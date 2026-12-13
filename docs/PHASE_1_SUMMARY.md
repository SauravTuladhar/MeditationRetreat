# Phase 1 Summary — Serene Mountain Sangha

Status snapshot as of 2026-12-13, for planning Phase 2. This describes what was actually built, not the original brief — see "Known limitations" for the gap between the two.

> **Update (2026-12-13, later the same day):** a 12-item client feedback list came in after this summary was written and is being worked in stages. **Stage 1 — nav highlighting, sticky mobile nav + back-to-top, admin-editable org name/logo, and an error-message audit across admin + the contact form — is done and deployed** (see the Admin/Website guides' Branding sections). **Stage 2 (gallery picker, background media, image optimization) and Stage 3 (visual redesign + preview-before-publish) are in progress / planned next.** Several items below this point ("Known limitations," "Natural Phase 2 candidates") were also resolved by commits made after this summary was first written — email notifications, SEO basics, and multi-user accounts all already shipped.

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

## Admin CMS (`/admin`, per-staff accounts)

- **Dashboard** — landing page after login
- **Blog & Dharma Media** — create/edit/delete posts
- **Retreats** — retreats/sessions schedule, create/edit/delete
- **Timetable** — daily schedule editor
- **Pages** — no-code page builder: draft/publish state, nav placement, block-based content, one page (`about`) locked from deletion
- **Donations** — settings for the public donations page
- **Gallery** — albums and images manager
- **Branding** — organization name and logo, propagates to header/footer/page titles (added in the Stage 1 feedback-list work, see the note above)
- **Theme** — brand colors with automatic contrast checking, propagates site-wide
- **Site Text / Labels (Locales)** — editable UI copy; currently English-only, structured so a developer can add another locale file later
- **Inquiries** — contact form submissions land here; mark read/unread, delete. Also emails staff via Resend if `RESEND_API_KEY`/`RESEND_TO_EMAIL` are configured.
- **Users** (Owner only) — add/remove staff accounts, change roles, reset passwords.

Every admin list/settings screen now shows the server's actual error message on a failed save/delete/archive instead of doing nothing visibly (Stage 1 work).

## Auth model

- Per-staff accounts (`admin_users` table: email, scrypt-hashed password, `owner`/`editor` role) + HMAC-signed session cookie (`SESSION_SECRET`), 12-hour session, no external auth library.
- `owner` can manage other accounts at Admin → Users; `editor` has every other admin screen. The last remaining owner can't be deleted or demoted.
- Production refuses to start with the placeholder example credentials or a short/weak secret (fails closed rather than silently running insecure).

## Storage

- All content lives in Supabase Postgres, behind two generic tables (`cms_collections`, `cms_settings` — see `supabase/schema.sql`) accessed through a `Store<T>`/`SettingsStore<T>` adapter (`lib/storage/collections.ts`). Admin-uploaded images go to a public Supabase Storage bucket (`uploads`).
- This replaced the original flat-JSON-file storage (`data/*.json`, still kept in the repo as historical seed content / reference, no longer read by the app). The original seed data was migrated into Supabase via `scripts/migrate-to-supabase.mjs`.
- Admin writes now persist in production, including on Vercel — the original limitation was Vercel's read-only runtime filesystem, which a real external database and object store aren't subject to.
- One subtlety worth knowing for Phase 2: Next.js patches the global `fetch()` to cache responses by default, even on `force-dynamic` routes. The Supabase client's underlying HTTP calls go through `fetch()`, so this silently served stale reads after a write until the client was configured with `cache: "no-store"` (`lib/storage/supabaseClient.ts`). Any future code that calls `fetch()` directly inside a Server Component/route should set `cache: "no-store"` (or `next: { revalidate: 0 }`) explicitly rather than assuming `force-dynamic` covers it.

## Known limitations (carry into Phase 2 planning)

1. **No image optimization/CDN pipeline** beyond whatever Next.js and Supabase Storage do by default. Slated for Stage 2 of the current feedback-list work.
2. **No gallery picker for block images** — image fields take a direct upload or URL; picking an existing gallery photo isn't wired up yet. Slated for Stage 2.
3. **No background-media (video/image) option for blocks** — Hero Banner and similar blocks take a single still image. Slated for Stage 2.
4. **No preview-before-publish** — a draft page/post can only be checked by temporarily publishing it. Slated for Stage 3.
5. **English only** — the locale system supports more languages structurally but only `locale-en.json`/`locale-en` exists.
6. **No automated tests** — correctness so far has been manual verification (build output, manual admin walkthroughs, and a manual read/write/upload round-trip against Supabase).
7. **Secrets hygiene**: `.env.production.local` was previously tracked in git (public repo) with a real password; it was untracked and real values (including the Supabase service_role key) are now set only via `.env.local` (gitignored) and the hosting provider's dashboard.

## What's shipped since this summary was first written

- Fixed stale static rendering on public pages and the admin login gate (both now re-render per request).
- **Replaced JSON-file storage with Supabase** (Postgres + Storage) so admin edits persist in production, including on Vercel — this was the main blocker preventing the CMS from working on the live site. Migrated existing seed content into Supabase.
- Contact-form email notifications (Resend), SEO basics (sitemap.xml, robots.txt, per-page metadata/OG tags), and multi-user admin accounts with Owner/Editor roles.
- **Stage 1 of a new 12-item client feedback list**: active nav highlighting, sticky mobile nav + back-to-top button, admin-editable organization name/logo (Branding), and an error-message audit across every admin list/settings screen and the public contact form.

## Natural next candidates

- **Stage 2 (next up):** a gallery picker for block image fields, background media (video/image) for blocks like Hero Banner, image optimization.
- **Stage 3:** visual redesign (warmer/more organic editorial look) and preview-before-publish (open a draft in a new tab before publishing).
- Additional locale(s).
- Automated test coverage for admin CRUD flows.
- Per-collection Postgres tables / stronger typing if the generic jsonb schema starts to feel limiting (e.g. for querying/reporting across collections).
