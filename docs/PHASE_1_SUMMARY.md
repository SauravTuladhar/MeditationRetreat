# Phase 1 Summary — Serene Mountain Sangha

Status snapshot as of 2026-12-13, for planning Phase 2. This describes what was actually built, not the original brief — see "Known limitations" for the gap between the two.

## Public site

| Page | Route | Source of content |
|---|---|---|
| Home | `/` | Theme + nav + strings, assembled from admin settings |
| Teachers | `/teachers` | Admin-managed |
| About | `/about` | Page builder (locked page) |
| Blog / Teachings & Media | `/blog`, `/blog/[slug]` | Posts CMS |
| Gallery | `/gallery` | Gallery albums/images CMS |
| Contact | `/contact` | Static form → writes to Inquiries |
| Donations | `/donations` | Donations settings CMS |
| Custom pages | `/[slug]` | Page builder, admin-created, draft/publish + nav placement |

All public routes were forced to `dynamic = "force-dynamic"` — previously they were statically prerendered once at build time and did not reflect admin edits made after a deploy.

## Admin CMS (`/admin`, single shared password)

- **Dashboard** — landing page after login
- **Blog & Dharma Media** — create/edit/delete posts
- **Retreats** — retreats/sessions schedule, create/edit/delete
- **Timetable** — daily schedule editor
- **Pages** — no-code page builder: draft/publish state, nav placement, block-based content, one page (`about`) locked from deletion
- **Donations** — settings for the public donations page
- **Gallery** — albums and images manager
- **Theme** — brand colors with automatic contrast checking, propagates site-wide
- **Site Text / Labels (Locales)** — editable UI copy; currently English-only, structured so a developer can add another locale file later
- **Inquiries** — contact form submissions land here; mark read/unread, delete. **No email notification exists yet** — someone has to check this page manually.

## Auth model

- Single shared admin password (`ADMIN_PASSWORD`) + HMAC-signed session cookie (`SESSION_SECRET`), 12-hour session, no external auth library.
- No per-user accounts, roles, or audit log of who changed what.
- Production refuses to start with the placeholder example credentials or a short/weak secret (fails closed rather than silently running insecure).

## Storage

- All content lives in Supabase Postgres, behind two generic tables (`cms_collections`, `cms_settings` — see `supabase/schema.sql`) accessed through a `Store<T>`/`SettingsStore<T>` adapter (`lib/storage/collections.ts`). Admin-uploaded images go to a public Supabase Storage bucket (`uploads`).
- This replaced the original flat-JSON-file storage (`data/*.json`, still kept in the repo as historical seed content / reference, no longer read by the app). The original seed data was migrated into Supabase via `scripts/migrate-to-supabase.mjs`.
- Admin writes now persist in production, including on Vercel — the original limitation was Vercel's read-only runtime filesystem, which a real external database and object store aren't subject to.
- One subtlety worth knowing for Phase 2: Next.js patches the global `fetch()` to cache responses by default, even on `force-dynamic` routes. The Supabase client's underlying HTTP calls go through `fetch()`, so this silently served stale reads after a write until the client was configured with `cache: "no-store"` (`lib/storage/supabaseClient.ts`). Any future code that calls `fetch()` directly inside a Server Component/route should set `cache: "no-store"` (or `next: { revalidate: 0 }`) explicitly rather than assuming `force-dynamic` covers it.

## Known limitations (carry into Phase 2 planning)

1. **No contact-form notifications.** Inquiries only show up if staff log into `/admin/inquiries` and look.
2. **No image optimization/CDN pipeline** beyond whatever Next.js and Supabase Storage do by default.
3. **Single admin password for everyone** — no per-staff accounts or permission levels.
4. **English only** — the locale system supports more languages structurally but only `locale-en.json`/`locale-en` exists.
5. **No automated tests** — correctness so far has been manual verification (build output, manual admin walkthroughs, and a manual read/write/upload round-trip against Supabase).
6. **Secrets hygiene**: `.env.production.local` was previously tracked in git (public repo) with a real password; it was untracked and real values (including the Supabase service_role key) are now set only via `.env.local` (gitignored) and the hosting provider's dashboard.

## What this session changed

- Fixed stale static rendering on public pages and the admin login gate (both now re-render per request).
- Set a real `ADMIN_PASSWORD` / `SESSION_SECRET` for production use, kept out of git.
- Stopped tracking `.env.production.local` in the public repo.
- **Replaced JSON-file storage with Supabase** (Postgres + Storage) so admin edits persist in production, including on Vercel — this was the main blocker preventing the CMS from working on the live site. Migrated existing seed content into Supabase.

## Natural Phase 2 candidates (not yet scoped or committed to)

- Email/Slack notification on new contact inquiries.
- Multi-user admin accounts with roles.
- Additional locale(s).
- Automated test coverage for admin CRUD flows.
- Per-collection Postgres tables / stronger typing if the generic jsonb schema starts to feel limiting (e.g. for querying/reporting across collections).
