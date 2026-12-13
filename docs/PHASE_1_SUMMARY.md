# Phase 1 Summary — Serene Mountain Sangha

Status snapshot as of 2026-12-13, for planning Phase 2. This describes what was actually built, not the original brief — see "Known limitations" for the gap between the two.

> **Update (2026-12-13, later the same day):** a 12-item client feedback list came in after this summary was written and was worked in stages, all now shipped. **Stage 1** — nav highlighting, sticky mobile nav + back-to-top, admin-editable org name/logo, and an error-message audit across admin + the contact form. **Stage 2** — a gallery picker for block image fields, an optional looping background video on the Hero block, and client-side resize/compression of uploaded photos. **Stage 3** — preview-before-publish (a staff-only new-tab link for draft pages/posts) and a warm/organic editorial visual pass on Quote Callout, Guru Spotlight, Text + Image Split, Card Grid, and Hero. See the Admin/Website guides for the staff-facing how-to. Several items below this point ("Known limitations," "Natural Phase 2 candidates") were also resolved by commits made after this summary was first written — email notifications, SEO basics, and multi-user accounts all already shipped.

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

1. **Image optimization is client-side only** — uploaded photos are downscaled/compressed in the browser before upload (`lib/images/clientResize.ts`), but there's still no `next/image`/CDN-level resizing-on-read, no responsive `srcset`, and no optimization at all for pasted external URLs. `next.config.mjs` deliberately opts out of `next/image` since admins can paste arbitrary external image URLs, not just their own uploads.
2. **Background video is paste-a-URL only** — Hero's `backgroundVideo` field takes a direct link (mirroring the existing Dharma Media audio/video pattern); there's no upload path for video files, and no YouTube/Vimeo-style embed support.
3. **Preview doesn't cover fixed-template pages** — Blog/Donations pull their real content from their own stores rather than `page.blocks`, so previewing one of those `PageDoc`s just shows a note instead of a true content preview.
4. **English only** — the locale system supports more languages structurally but only `locale-en.json`/`locale-en` exists.
5. **No automated tests** — correctness so far has been manual verification (build output, manual admin walkthroughs, and a manual read/write/upload round-trip against Supabase).
6. **Secrets hygiene**: `.env.production.local` was previously tracked in git (public repo) with a real password; it was untracked and real values (including the Supabase service_role key) are now set only via `.env.local` (gitignored) and the hosting provider's dashboard.

## What's shipped since this summary was first written

- Fixed stale static rendering on public pages and the admin login gate (both now re-render per request).
- **Replaced JSON-file storage with Supabase** (Postgres + Storage) so admin edits persist in production, including on Vercel — this was the main blocker preventing the CMS from working on the live site. Migrated existing seed content into Supabase.
- Contact-form email notifications (Resend), SEO basics (sitemap.xml, robots.txt, per-page metadata/OG tags), and multi-user admin accounts with Owner/Editor roles.
- **All three stages of a 12-item client feedback list:**
  - *Stage 1* — active nav highlighting, sticky mobile nav + back-to-top button, admin-editable organization name/logo (Branding), and an error-message audit across every admin list/settings screen and the public contact form.
  - *Stage 2* — a gallery picker (`components/admin/GalleryPickerModal.tsx`) wired into every image field via `ImageUploadField.tsx`, an optional looping background video on Hero, and client-side photo resize/compression before upload.
  - *Stage 3* — preview-before-publish for pages and blog posts (`/preview/pages/[id]`, `/preview/blog/[id]`), and a warm/organic editorial visual pass (two new design tokens, `--radius-organic`/`--shadow-soft`) on Quote Callout, Guru Spotlight, Text + Image Split, Card Grid, and Hero.

## Natural next candidates

- Server-side/CDN image optimization (e.g. Supabase Storage's transform API) to go further than the client-side resize already in place.
- Extending the warm/organic redesign pass to the blocks deliberately left out this round (Donations, Contact, FAQ, Timetable, Upcoming Retreats) and to the admin UI, if the look lands well.
- Additional locale(s).
- Automated test coverage for admin CRUD flows.
- Per-collection Postgres tables / stronger typing if the generic jsonb schema starts to feel limiting (e.g. for querying/reporting across collections).
