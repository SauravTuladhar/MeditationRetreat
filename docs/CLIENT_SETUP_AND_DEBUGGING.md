# Client Setup & Debugging Guide

For developers handing this site off to a new meditation center's non-technical staff.

## Setting up a new client deployment

1. Copy this codebase (or branch/fork it) per client.
2. Create a Supabase project for this client. In its SQL editor, run `supabase/schema.sql` (creates `cms_collections`, `cms_settings`, and `admin_users`). Under Storage, create a public bucket named `uploads`.
3. Copy `.env.example` to `.env.local` and set:
   - `SESSION_SECRET` — a long random string (`openssl rand -hex 32`). Never reuse one across clients, and never leave it as the shipped example value.
   - `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` — from this client's Supabase project (Settings → API). The service_role key is sensitive: never commit it, never send it to the browser.
   - `SITE_URL` — this deployment's public URL, used for the sitemap/robots/OG images.
   - `RESEND_API_KEY` / `RESEND_TO_EMAIL` / `RESEND_FROM_EMAIL` — optional, for contact-form email notifications (see "Common admin tasks" below).
4. If starting from the seed content, run `node --env-file=.env.local scripts/migrate-to-supabase.mjs` once to copy `data/*.json` into the new Supabase project. Otherwise seed the two tables directly for this client's real content.
5. Create this client's real Owner admin account: `node --env-file=.env.local scripts/create-admin-user.mjs --email <staff email> --password '<temporary password>' --role owner`. There's no other way to get the first account in.
6. On a hosting platform (Vercel, Railway, etc.), set all the variables above in the platform's environment variable settings — `.env.local` is never deployed (it's gitignored).
7. `npm install`, `npm run build`, `npm run start` (or deploy to your usual host).
8. After first login, set this client's organization name and logo at **Admin → Branding** — it flows into the header, footer, and every page's `<title>`/OG tags immediately, no redeploy needed. (`app/layout.tsx`'s static `metadata.title` is only a fallback for the 404 page and other routes with no page-level title; update it too if you want that fallback to match.)

## Credential enforcement

`.env.example`'s `SESSION_SECRET` value is public — anyone who can read this repository already knows it. If a **production** deployment (`NODE_ENV=production`, which hosting platforms set automatically) is still using that exact value, `lib/auth/session.ts`'s `hasSecureSessionSecretConfigured()` deliberately disables the entire admin area rather than letting anyone forge a session cookie with a publicly-known signing key. The login page shows an "Admin setup required" message instead of a form until a real value is set. Local development (`npm run dev`) is exempt, so the sample `.env.local` keeps working for a quick test run.

If you see that message on a deployment you expect to work, set `SESSION_SECRET` to a real value in the hosting platform's project settings and redeploy.

## First login

Go to `/admin` and sign in with the email/password created by `scripts/create-admin-user.mjs` in step 5 above. The session cookie lasts 12 hours; staff will need to log in again after that. Once logged in as Owner, add other staff accounts at **Admin → Users** rather than sharing one login — see "Common admin tasks" below.

## Common admin tasks

- **Add a blog post / Dharma talk:** Admin → Blog & Dharma Media → New Post. Save as Draft to preview, Publish when ready.
- **Add a retreat:** Admin → Retreats & Sessions → New Retreat. Use the ↑/↓ buttons to reorder how retreats appear on the public Upcoming Retreats block.
- **Edit the daily schedule:** Admin → Daily Timetable. Each field saves automatically when you click away from it.
- **Set the organization name/logo:** Admin → Branding — shown in the header, footer, and page titles.
- **Change colors:** Admin → Theme & Colors.
- **Preview a draft before publishing:** open the page/post in Pages & Layouts or Blog & Dharma Media, save it at least once, then click **Preview ↗** — opens `/preview/pages/<id>` or `/preview/blog/<id>` in a new tab, gated by the same session cookie as every other admin page (works in any tab of a browser that's already signed in; visitors get redirected to `/admin/login`).
- **Pick an existing gallery photo for a block/branding image:** click **Choose from gallery** on any image field instead of uploading/pasting a URL again. The badge next to each color shows whether text drawn on it will stay readable (WCAG AA); if not, the site still auto-picks black or white text so nothing becomes illegible. "Reset to Default Theme" restores the original palette.
- **Create a new page:** Admin → Pages & Layouts → New Page → pick a starting layout → add/remove/reorder blocks → set navigation placement → Publish.
- **Upload gallery photos:** Admin → Media / Gallery → add an album, then upload photos into it. To show an album on a page, add a "Gallery Grid" block and enter that album's ID (shown under its name).
- **Update bank/QR donation details:** Admin → Donations.
- **Check contact form submissions:** Admin → Contact Inquiries. If `RESEND_API_KEY`/`RESEND_TO_EMAIL` are set, staff also get an email per submission (`lib/email/resend.ts`); if either is unset, email is silently skipped and inquiries still only show up in this screen.
- **Manage staff accounts:** Admin → Users (Owner only) — add/remove accounts, change roles, reset a password. Any signed-in user can change their own password at Admin → My Account.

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
- **Login page shows "Admin setup required" instead of a password field:** `SESSION_SECRET` in this environment still matches the public `.env.example` placeholder — see "Credential enforcement" above.
- **Can't log in at all / forgot the only Owner's password:** Reset it directly with `node --env-file=.env.local scripts/create-admin-user.mjs --email <their email> --password '<new password>' --role owner` — it upserts, so running it again for an existing email just resets that account.
- **Contact form submits fine but no email arrives:** Check `RESEND_API_KEY`/`RESEND_TO_EMAIL` are set in this environment and check server logs for `[email]` warnings/errors; the form itself never fails because of email delivery problems (see `app/api/inquiries/route.ts`).
- **An uploaded image is missing:** Uploads go to the Supabase Storage bucket named `uploads` (`app/api/admin/upload/route.ts`) — confirm that bucket exists and is public in this environment's Supabase project, and that `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` point at the right project.
- **Admin edits aren't showing up on the public site:** Confirm `SUPABASE_URL`/`SUPABASE_SERVICE_ROLE_KEY` are set in this environment (missing env vars throw rather than silently falling back) and that this environment's Supabase project actually has `supabase/schema.sql` applied.
- **`next build` fails prerendering `/_not-found`:** the root `app/layout.tsx`'s `metadata` export must stay static (no `generateMetadata` doing a dynamic fetch) — Next always needs a static shell for the auto-generated 404 page, and a dynamic fetch there breaks it. Per-page dynamic titles belong in that page's own `generateMetadata` (see `buildMetadata` in `lib/seo.ts`), not the root layout.
- **A Hero background video doesn't play:** `backgroundVideo` takes a direct link to an MP4/WebM file (same pattern as Dharma Media's audio/video field) — there's no YouTube/Vimeo-style embed support, so a page URL rather than a direct file link will silently fail and fall back to the background image.
- **An uploaded photo still looks huge:** `lib/images/clientResize.ts` only resizes JPEG/PNG/WEBP that exceed ~2000px on the long edge — SVGs and GIFs are intentionally left untouched (vector / animated-frame formats), and a resize failure (e.g. an unusual browser) silently falls back to uploading the original file rather than blocking the upload.
- **Preview link 404s or bounces to login:** the preview route (`app/(site)/preview/pages/[id]`, `app/(site)/preview/blog/[id]`) looks the record up **by id**, not slug, and redirects to `/admin/login` if there's no valid session cookie in that browser tab — confirm the page/post was saved at least once (so it has an id) and that you're signed in.
- **Draft content shows on the public site:** Confirm the content's `status` is `draft`, not `published`, from its admin edit screen — draft posts/pages intentionally 404 for visitors via `getPublishedPageBySlug`/the posts filter in `app/(site)/blog/page.tsx`.
