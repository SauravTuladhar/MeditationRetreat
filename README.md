# Serene Mountain Sangha — Meditation Center Website & CMS

A responsive public website plus a no-code admin CMS for meditation centers and retreat spaces, built with Next.js (App Router), TypeScript, Tailwind CSS, and local JSON-file storage.

## Live demo

**https://retreat-silk.vercel.app/**

> ⚠️ **Known limitation on Vercel:** this app stores content as JSON files on disk (see "What is the database" in `docs/ARCHITECTURE.md`). Vercel's production filesystem is read-only at runtime, so you can browse the live public site, but **admin edits (new posts, uploads, theme changes, etc.) will fail to save** on this specific deployment. For a fully working admin, either run it locally (below), deploy to a host with a persistent filesystem (Railway, Render, Fly.io, a VPS), or swap the storage adapter for a real database (Vercel Postgres, Supabase, etc. — see `docs/ARCHITECTURE.md` for how the adapter is designed to be swapped).

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # already done for this sample; edit the password/secret for a real deployment
npm run dev
```

- Public site: http://localhost:3000
- Admin CMS: http://localhost:3000/admin (password from `ADMIN_PASSWORD` in `.env.local`, default `sangha2026`)

**Before deploying anywhere public:** change `ADMIN_PASSWORD` and `SESSION_SECRET` away from the `.env.example` placeholders. Those values are visible to anyone who can read this repo.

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
