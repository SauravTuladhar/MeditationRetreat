# Serene Mountain Sangha — Meditation Center Website & CMS

A responsive public website plus a no-code admin CMS for meditation centers and retreat spaces, built with Next.js (App Router), TypeScript, Tailwind CSS, and Supabase (Postgres + Storage).

## Live demo

**https://retreat-silk.vercel.app/**

Admin edits now persist on Vercel: content and uploaded images are stored in Supabase rather than on the local filesystem, so they survive both read-only runtime disks and redeploys.

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD, SESSION_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
npm run dev
```

Before first run, create a Supabase project, run `supabase/schema.sql` in its SQL editor, and create a public Storage bucket named `uploads`. See `docs/CLIENT_SETUP_AND_DEBUGGING.md` for the full setup steps.

- Public site: http://localhost:3000
- Admin CMS: http://localhost:3000/admin (password from `ADMIN_PASSWORD` in `.env.local`)

**Before deploying anywhere public:** change `ADMIN_PASSWORD` and `SESSION_SECRET` away from the `.env.example` placeholders, and never commit real Supabase or session credentials to git.

## What's included

- All public pages from the brief: Home, Teachers, About, Blog/Teachings & Media, Gallery, Contact, Donations, plus admin-created custom pages.
- A no-code admin dashboard: blog & Dharma media, retreats/sessions schedule, daily timetable, page builder with draft/publish and nav placement, donations settings, media/gallery manager, theme & brand colors with automatic contrast checking, and editable UI text labels.
- Seed content for a sample center ("Serene Mountain Sangha") so every page and admin flow can be tested immediately.

## Documentation

| Guide | Audience | Covers |
|---|---|---|
| [`docs/ADMIN_USER_GUIDE.md`](docs/ADMIN_USER_GUIDE.md) | Center staff (non-technical) | Step-by-step how-to for every admin screen: posts, retreats, timetable, pages, donations, gallery, theme, labels |
| [`docs/WEBSITE_GUIDE.md`](docs/WEBSITE_GUIDE.md) | Staff / stakeholders | What each public page shows visitors, and which admin screen controls it |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Developers | How the app is built: folder structure, theme propagation, block isolation, storage adapter |
| [`docs/CLIENT_SETUP_AND_DEBUGGING.md`](docs/CLIENT_SETUP_AND_DEBUGGING.md) | Developers | Setting up a new client deployment, swapping storage, adding block types, debugging |
