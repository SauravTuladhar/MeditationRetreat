# Client Setup & Debugging Guide

For developers handing this site off to a new meditation center's non-technical staff.

## Setting up a new client deployment

1. Copy this codebase (or branch/fork it) per client.
2. Create a Supabase project for this client. In its SQL editor, run `supabase/schema.sql`. Under Storage, create a public bucket named `uploads`.
3. Copy `.env.example` to `.env.local` and set:
   - `ADMIN_PASSWORD` — the password this center's staff will use at `/admin`. **Do not leave this as `change-me`** — see "Credential enforcement" below.
   - `SESSION_SECRET` — a long random string (`openssl rand -hex 32`). Never reuse one across clients, and never leave it as the shipped example value.
   - `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — from this client's Supabase project (Settings → API). The service_role key is sensitive: never commit it, never send it to the browser.
4. If starting from the seed content, run `node --env-file=.env.local scripts/migrate-to-supabase.mjs` once to copy `data/*.json` into the new Supabase project. Otherwise seed the two tables directly for this client's real content.
5. On a hosting platform (Vercel, Railway, etc.), set all four variables above in the platform's environment variable settings — `.env.local` is never deployed (it's gitignored).
6. Update the site name in `app/layout.tsx` (`metadata.title`) and `app/(site)/layout.tsx` (`SITE_NAME`).
7. `npm install`, `npm run build`, `npm run start` (or deploy to your usual host).

## Credential enforcement

`.env.example`'s `ADMIN_PASSWORD`/`SESSION_SECRET` values are public — anyone who can read this repository already knows them. If a **production** deployment (`NODE_ENV=production`, which hosting platforms set automatically) is still using those exact values, `lib/auth/session.ts`'s `hasSecureCredentialsConfigured()` deliberately disables the entire admin area rather than letting anyone log in or forge a session cookie with publicly-known values. The login page shows an "Admin setup required" message instead of a form until real values are set. Local development (`npm run dev`) is exempt, so the sample `.env.local` keeps working for a quick test run.

If you see that message on a deployment you expect to work, set both variables to real values in the hosting platform's project settings and redeploy.

## First login

Go to `/admin`, enter the `ADMIN_PASSWORD` from `.env.local` (or your hosting platform's environment settings). The session cookie lasts 12 hours; staff will need to log in again after that.

## Common admin tasks

- **Add a blog post / Dharma talk:** Admin → Blog & Dharma Media → New Post. Save as Draft to preview, Publish when ready.
- **Add a retreat:** Admin → Retreats & Sessions → New Retreat. Use the ↑/↓ buttons to reorder how retreats appear on the public Upcoming Retreats block.
- **Edit the daily schedule:** Admin → Daily Timetable. Each field saves automatically when you click away from it.
- **Change colors:** Admin → Theme & Colors. The badge next to each color shows whether text drawn on it will stay readable (WCAG AA); if not, the site still auto-picks black or white text so nothing becomes illegible. "Reset to Default Theme" restores the original palette.
- **Create a new page:** Admin → Pages & Layouts → New Page → pick a starting layout → add/remove/reorder blocks → set navigation placement → Publish.
- **Upload gallery photos:** Admin → Media / Gallery → add an album, then upload photos into it. To show an album on a page, add a "Gallery Grid" block and enter that album's ID (shown under its name).
- **Update bank/QR donation details:** Admin → Donations.
- **Check contact form submissions:** Admin → Contact Inquiries. There is no email notification by default (see `app/api/inquiries/route.ts`) — staff must check this screen periodically, or a developer should wire up an email/webhook notification here for a real deployment.

## Swapping the storage layer

All reads/writes go through `lib/storage/collections.ts`, which exposes one `Store<T>` (or `SettingsStore<T>`) per collection, backed today by `lib/storage/supabaseStore.ts` (two generic Postgres tables in Supabase — see `supabase/schema.sql`). To move to a different database:

1. Write a new class implementing `Store<T>`/`SettingsStore<T>` (see `lib/storage/types.ts`) against your database of choice.
2. Replace the instantiations in `lib/storage/collections.ts`.
3. Nothing else changes — no route, page, or block imports the store implementation directly.

## Adding a new block type

1. Create `blocks/<Name>/schema.ts` (a Zod schema + a `FieldSpec[]` describing the admin form), `blocks/<Name>/<Name>.tsx` (the component), and `blocks/<Name>/index.ts` (barrel export).
2. Register it in `blocks/registry.ts`.
3. It's now selectable in the Page Builder's "Add Block" dropdown with a fully generic admin form — no admin UI code needed.

## Adding another language

1. Duplicate `locales/en.json` as `locales/<code>.json` with translated values (same keys).
2. Duplicate `lib/i18n.ts`'s merge logic for the new locale, or parameterize it by an active-locale setting.
3. Admin → Site Text / Labels already lets staff tweak wording per locale once wired up; this mainly requires a locale switcher in `SiteHeader`/root layout for a visitor-facing toggle.

## Debugging checklist

- **A page/block looks broken, not missing:** Check the browser console / server logs for `[block:<Type>] render error` — that's `BlockErrorBoundary` reporting exactly which block failed; the rest of the page is unaffected by design.
- **"This section was skipped" message on a page:** The block's saved `props` failed Zod validation (likely a required field left empty) — open it in the Page Builder and re-save.
- **Admin pages don't load / keep redirecting to login:** The session cookie expired (12h) or `SESSION_SECRET` changed (invalidates old cookies) — just log in again.
- **Login page shows "Admin setup required" instead of a password field:** `ADMIN_PASSWORD`/`SESSION_SECRET` in this environment still match the public `.env.example` placeholders — see "Credential enforcement" above.
- **An uploaded image is missing:** Uploads go to the Supabase Storage bucket named `uploads` (`app/api/admin/upload/route.ts`) — confirm that bucket exists and is public in this environment's Supabase project, and that `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` point at the right project.
- **Admin edits aren't showing up on the public site:** Confirm `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` are set in this environment (missing env vars throw rather than silently falling back) and that this environment's Supabase project actually has `supabase/schema.sql` applied.
- **Draft content shows on the public site:** Confirm the content's `status` is `draft`, not `published`, from its admin edit screen — draft posts/pages intentionally 404 for visitors via `getPublishedPageBySlug`/the posts filter in `app/(site)/blog/page.tsx`.
