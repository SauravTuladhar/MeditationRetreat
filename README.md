# Serene Mountain Sangha — Meditation Center Website & CMS

A responsive public website plus a no-code admin CMS for meditation centers and retreat spaces, built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase (Postgres + Storage).

## Live demo

**https://retreat-silk.vercel.app/**

Admin edits now persist on Vercel: content and uploaded images are stored in Supabase rather than on the local filesystem, so they survive both read-only runtime disks and redeploys.

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # set SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (SITE_URL/RESEND_* optional)
npm run dev
```

Before first run:
1. Create a Supabase project, run `supabase/schema.sql` in its SQL editor, and create a public Storage bucket named `uploads`.
2. Create your Owner account: `node --env-file=.env.local scripts/create-admin-user.mjs --email you@example.com --password '...' --role owner` — there's no sign-up form, this is the only way to get the first account in.

See `docs/CLIENT_SETUP_AND_DEBUGGING.md` for the full setup steps.

- Public site: http://localhost:3000
- Admin CMS: http://localhost:3000/admin (sign in with the email/password from step 2 above)

**Before deploying anywhere public:** change `SESSION_SECRET` away from the `.env.example` placeholder, and never commit real Supabase, Resend, or session credentials to git.

## What's included

- All public pages from the brief: Home, Teachers, About, Blog/Teachings & Media, Gallery, Contact, Donations, plus admin-created custom pages.
- A no-code admin dashboard: blog & Dharma media, retreats/sessions schedule, daily timetable, page builder with draft/publish and nav placement, donations settings, media/gallery manager, theme & brand colors with automatic contrast checking, editable organization name/logo, editable UI text labels, and multi-user accounts with Owner/Editor roles.
- Contact-form email notifications (Resend) and SEO basics (sitemap.xml, robots.txt, per-page metadata/OG tags) — both optional/graceful if not configured.
- Polished navigation: the current page is highlighted in both the public and admin nav, the public header freezes in place while scrolling on mobile, and a back-to-top button appears on larger screens once you've scrolled down.
- Every admin list/settings screen and the public contact form show the server's actual error message on failure (expired session, validation error, network blip) instead of failing silently.
- A gallery picker for every block/branding image field, an optional looping background video on the Hero block, and automatic client-side resizing/compression of uploaded photos.
- Preview-before-publish: a staff-only link opens any draft page or blog post in a new tab, rendered exactly as visitors will see it once published.
- A warm/organic editorial visual pass (soft shadows, hand-placed accent shapes, decorative pull-quote styling) on the Hero, Quote Callout, Guru Spotlight, Text + Image Split, and Card Grid blocks.
- Seed content for a sample center ("Serene Mountain Sangha") so every page and admin flow can be tested immediately.

## Documentation

| Guide | Audience | Covers |
|---|---|---|
| [`docs/ADMIN_USER_GUIDE.md`](docs/ADMIN_USER_GUIDE.md) | Center staff (non-technical) | Step-by-step how-to for every admin screen: posts, retreats, timetable, pages, donations, gallery, theme, labels |
| [`docs/WEBSITE_GUIDE.md`](docs/WEBSITE_GUIDE.md) | Staff / stakeholders | What each public page shows visitors, and which admin screen controls it |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Developers | How the app is built: folder structure, theme propagation, block isolation, storage adapter |
| [`docs/CLIENT_SETUP_AND_DEBUGGING.md`](docs/CLIENT_SETUP_AND_DEBUGGING.md) | Developers | Setting up a new client deployment, swapping storage, adding block types, debugging |
