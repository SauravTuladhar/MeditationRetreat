# Serene Mountain Sangha — Meditation Center Website & CMS

A responsive public website plus a no-code admin CMS for meditation centers and retreat spaces, built with Next.js (App Router), TypeScript, Tailwind CSS, and local JSON-file storage.

## Quick start

```bash
npm install
cp .env.example .env.local   # already done for this sample; edit the password/secret for a real deployment
npm run dev
```

- Public site: http://localhost:3000
- Admin CMS: http://localhost:3000/admin (password from `ADMIN_PASSWORD` in `.env.local`, default `sangha2026`)

## What's included

- All public pages from the brief: Home, Teachers, About, Blog/Teachings & Media, Gallery, Contact, Donations, plus admin-created custom pages.
- A no-code admin dashboard: blog & Dharma media, retreats/sessions schedule, daily timetable, page builder with draft/publish and nav placement, donations settings, media/gallery manager, theme & brand colors with automatic contrast checking, and editable UI text labels.
- Seed content for a sample center ("Serene Mountain Sangha") so every page and admin flow can be tested immediately.

See `docs/ARCHITECTURE.md` for how it's built and `docs/CLIENT_SETUP_AND_DEBUGGING.md` for a handoff guide aimed at developers deploying this for a new center.
