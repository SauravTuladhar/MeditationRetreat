# Architecture

## Stack

Next.js 14 (App Router) + TypeScript + Tailwind CSS, with Supabase (Postgres + Storage) behind an adapter interface.

## Folder structure

```
app/
  (site)/        Public, visitor-facing routes (route group adds no URL segment)
  admin/
    login/       Public login page
    (protected)/ Everything requiring a signed-in admin session
  api/
    admin/       Admin-only CRUD endpoints (each checks the session itself, see "Auth")
    inquiries/   Public contact-form endpoint
blocks/          One self-contained folder per content block type (see "Blocks")
components/      Shared UI; components/admin/ holds admin-only building blocks
lib/             Storage adapter, theme/contrast logic, auth, markdown, i18n, shared types
data/            Original JSON seed content -- migrated into Supabase once via scripts/migrate-to-supabase.mjs, kept here as the historical/reference source, no longer read by the running app
locales/         Default UI string keys (locales/en.json)
public/seed/     Placeholder images used by the seed data (static, bundled)
styles/          tokens.css (default design tokens) and globals.css (base styles, motion, a11y)
docs/            This file and the client setup guide
supabase/        schema.sql -- run once in the Supabase SQL editor for a new deployment
scripts/         migrate-to-supabase.mjs -- one-time data/*.json -> Supabase migration
```

Admin-uploaded images (gallery photos, blog covers, QR codes) go to a Supabase Storage bucket named `uploads`, not to `public/uploads/` -- the deployed host's filesystem may be read-only or ephemeral at runtime (e.g. Vercel), so disk writes there would silently fail or not survive the next deploy.

## How pages are rendered

Every public page -- including the seven built-in pages (Home, Teachers, About, Blog, Gallery, Contact, Donations) -- has a corresponding `PageDoc` record in the `pages` collection (Supabase, via `pagesStore` -- see "Storage adapter" below) with a `status` (draft/published) and a `navPlacement` (header/footer/both/hidden). `lib/navigation.ts` builds the header and footer nav purely by reading published pages; there is no separate menu structure to keep in sync. `SiteHeader`/`AdminShell` compare each nav item's `href` against `usePathname()` to highlight the current page (`aria-current="page"` plus a style hook), so this also stays in sync automatically as pages are added or renamed.

Most pages render their `blocks` array through `components/BlockRenderer.tsx`. Two pages -- Blog and Donations -- have `usesFixedTemplate: true` and instead render a dedicated template (`app/(site)/blog/page.tsx`, `app/(site)/donations/page.tsx`) that pulls directly from the blog posts / donation settings collections, because a paginated, filterable post list and a bank-details-with-copy-buttons layout don't fit the generic block model well. Their `PageDoc` still carries title/status/nav metadata so they behave consistently in the admin Pages list and in navigation.

Any page an admin creates through **Pages & Layouts** in the admin is served by `app/(site)/[slug]/page.tsx`, a catch-all route. Next.js resolves the specific routes (`/`, `/teachers`, `/about`, ...) before falling back to this dynamic segment, so the seven reserved slugs never collide with a custom page.

## Blocks: schema, admin form, and fault isolation

Every entry in the brief's block list (Hero Banner, Text + Image Split, Guru Spotlight, Upcoming Retreats & Sessions, Daily Timetable, Dharma Audio/Video Media, Card Grid, Gallery Grid, Quote/Teaching Callout, Donation Block, Contact/Location Block, FAQ/Schedule List) lives in its own folder under `blocks/`:

```
blocks/Hero/
  schema.ts   Zod schema (the prop contract) + FieldSpec[] describing the admin form fields
  Hero.tsx    The presentational component
  index.ts    Re-exports { schema, fields, Component }
```

`blocks/registry.ts` is the **only** place that maps a block's `type` string to its schema/fields/component. Adding a new block type means creating one more folder and one more line in the registry -- nothing else in the app needs to change.

Two things make a bug in one block harmless to the rest of a page:

1. **Validation first.** `BlockRenderer` runs each block's `props` through its Zod `schema.safeParse` before rendering. A missing field, bad type, or hand-edited JSON produces a small "this section was skipped" placeholder instead of a crash.
2. **Error boundary second.** Every block render is also wrapped in `components/BlockErrorBoundary.tsx`, a Client Component using `getDerivedStateFromError`. React error boundaries catch render errors from their children even when those children are Server Components rendered during SSR -- so even a runtime error inside a block's rendering (not just a bad prop) is caught locally. The rest of the page, and every other block, renders normally.

The admin's **Page Builder** (`components/admin/PageBuilder.tsx` + `components/admin/BlockPropsForm.tsx`) generates its editing UI purely from each block's `fields: FieldSpec[]` -- there is no bespoke admin form per block type. Two field types (`cards`, `faqs`) are the only composite (list-of-object) cases; everything else is a scalar text/textarea/markdown/image/url/number/boolean/select field handled generically.

## Theme variables & contrast guards

`themeSettingsStore` (Supabase-backed, see "Storage adapter" below) holds four values an admin controls from **Theme & Colors**: `primaryColor`, `secondaryColor`, `surfaceColor`, `fontPreset`. On every request, both the public `(site)` layout and the admin layout call `lib/theme/cssVars.ts`, which:

1. Reads the saved theme.
2. For each brand color, calls `lib/theme/contrast.ts` to compute the WCAG contrast ratio against black and white text and picks whichever passes (or is closer to passing) as the `--color-on-*` variable.
3. Emits a `:root { --color-primary: ...; }` block as an inline `<style>` tag.

Tailwind's config (`tailwind.config.ts`) maps utility classes like `bg-primary`, `text-on-primary`, `bg-secondary` directly to these CSS custom properties. The result: one theme save propagates to every page and every block instantly, with no rebuild, and body text drawn on a custom brand color always stays legible because the "on-color" is computed, not guessed by the admin.

The admin Theme page re-uses the exact same `checkContrast` function client-side to show a live AA pass/fail badge next to each color picker, and includes a "Reset to Default Theme" button that writes `lib/theme/defaultTheme.ts`'s values back into `themeSettingsStore`.

## Storage adapter

`lib/storage/types.ts` defines two small interfaces: `Store<T>` (list/get/create/update/remove) for collections, and `SettingsStore<T>` (read/write) for single-document settings like theme or donations. `lib/storage/supabaseStore.ts` implements both against two generic Postgres tables (`cms_collections`, `cms_settings` — see `supabase/schema.sql`), using jsonb so adding/changing a field in `lib/types.ts` never needs a schema migration. `lib/storage/collections.ts` is the only file that wires a collection name to a concrete store instance; `lib/storage/jsonStore.ts` (the original file-backed implementation) is kept only as a reference, unused by the running app.

To move to a different database later: write one new class implementing `Store<T>`/`SettingsStore<T>` against it, and swap the instantiations in `collections.ts`. No route, component, or block needs to change, because they only ever import from `collections.ts`, never from the store implementation directly.

## Auth

Each staff member has their own account in the `admin_users` Supabase table (email, scrypt-hashed password, `role`: `owner` or `editor` — see `supabase/schema.sql`). `lib/auth/passwords.ts` hashes/verifies passwords with Node's built-in `scrypt`; `lib/auth/session.ts` implements an HMAC-signed, HttpOnly session cookie carrying `{ id, email, role, expiresAt }` as a signed base64url JSON blob — still no external auth library. `app/admin/(protected)/layout.tsx` redirects unauthenticated page loads to `/admin/login`; `lib/auth/apiGuard.ts`'s `requireAdmin()` is called at the top of every admin API route (API routes are reachable directly and the UI-level redirect doesn't protect them), and `requireOwner()` additionally rejects non-owners for the user-management routes.

**Roles.** `owner` can do everything, including adding/removing/resetting other users via **Admin → Users** (`app/admin/(protected)/users/`, `app/api/admin/users/`); `editor` can use every other admin screen but not that one — enforced both by hiding the nav link (`components/admin/AdminShell.tsx`) and by `requireOwner()` on the API routes themselves, since hiding a link is not access control. The last remaining owner can't be deleted or demoted (`countOwners()` in `lib/storage/adminUsers.ts`), so a deployment can't lock itself out. Any signed-in user, regardless of role, can change their own password at **Admin → My Account** (`app/api/admin/account/route.ts`, scoped to their own id).

**Bootstrapping the first account.** There's no sign-up flow — `scripts/create-admin-user.mjs` creates (or updates, if the email exists) a row in `admin_users` directly against Supabase, since the admin UI itself requires being logged in already. Run it once per deployment to create the real Owner account.

**Credential enforcement.** `.env.example`'s `SESSION_SECRET` placeholder is public (visible to anyone who reads this repository), and it's not just incidental — it's what signs the session cookie. If a production deployment kept the example value, anyone could compute a valid HMAC signature themselves and forge an admin cookie for any role without ever logging in. `hasSecureSessionSecretConfigured()` in `lib/auth/session.ts` closes this: in production (`NODE_ENV=production`), `getSessionUser()` refuses to trust any cookie while `SESSION_SECRET` still matches the shipped example value (or is missing/too short) — the admin area fails closed rather than being exploitable. `app/admin/login/page.tsx` checks this server-side and shows setup instructions instead of a login form in that state. Local development is exempt so the sample `.env.local` keeps working out of the box.

## Accessibility & motion

- `styles/globals.css` gates all transition/fade/lightbox animation behind `@media (prefers-reduced-motion: no-preference)`.
- Automatic contrast guarding (above) keeps text legible regardless of chosen brand colors.
- Every interactive element has a visible `:focus-visible` ring, images carry alt-text fields in their block schemas, and the public layout includes a skip-to-content link and semantic landmarks (`header`, `nav`, `main`, `footer`).
- `components/BackToTopButton.tsx` reads `prefers-reduced-motion` directly (`window.matchMedia`) to choose `scrollTo`'s `behavior: "auto"` vs `"smooth"`, since that scroll call happens outside CSS and isn't covered by the `globals.css` gate above.

## Organization identity (Branding)

`siteIdentityStore` (`lib/storage/collections.ts`, same `SupabaseSettingsStore` pattern as `themeSettingsStore`) holds `{ name, logoUrl? }`, editable from **Admin → Branding** (`app/admin/(protected)/branding/page.tsx`, `app/api/admin/branding/route.ts`). The `(site)` layout reads it and passes `name`/`logoUrl` into `SiteHeader`/`SiteFooter`; `lib/seo.ts`'s `buildMetadata()` reads it directly so every public page's `<title>`/OG tags stay in sync with no changes needed at each page's `generateMetadata` call site. The root `app/layout.tsx` metadata is intentionally **static** (not wired to this store) -- see "Known gotchas" below for why.

## Known gotchas

- **Root layout metadata must stay static.** Giving `app/layout.tsx` a `generateMetadata()` that does a dynamic (Supabase) fetch breaks `next build`: Next always needs a static shell for the auto-generated `/_not-found` page, and a dynamic fetch in the root layout forces that page dynamic too, which fails. Per-page dynamic titles belong in that page's own `generateMetadata` (every public page already has one, via `buildMetadata()`), not the root layout. The root layout's static title is only a fallback for 404s and admin-only routes with no page-level title.

## Multi-language-ready labels

`locales/en.json` is the structural source of truth for every UI string key (nav labels, buttons, etc.). `localeStore` (Supabase-backed, `lib/storage/collections.ts`) holds per-client overrides editable from **Site Text / Labels** in the admin, merged on top of the defaults at request time by `lib/i18n.ts`. A future locale (e.g. Spanish) would ship as its own `locales/es.json` file plus a second `SupabaseSettingsStore` keyed `locale-es` using the same merge strategy and an admin-facing locale switcher -- the key structure already supports it without touching any page layout.

## Media handling (gallery picker, background video, client-side resize)

Every block image field and the Branding logo/Donations QR code fields funnel through one component, `components/admin/ImageUploadField.tsx` -- both the generic `"image"` case in `components/admin/BlockPropsForm.tsx` and `CardsField`'s per-card image inside that same file call it directly. This is deliberate: a feature added to `ImageUploadField` once (the gallery picker, client-side resize) applies everywhere an admin picks an image, with no changes needed to `BlockPropsForm.tsx` or any `blocks/*/schema.ts`.

- **Gallery picker.** `components/admin/GalleryPickerModal.tsx` fetches the same admin-gated `/api/admin/gallery/albums` and `/api/admin/gallery/images` endpoints the Media/Gallery admin page already uses, groups images by album, and calls the field's existing `onChange(url)` on selection -- identical codepath to pasting a URL. No new API route.
- **Client-side resize.** `lib/images/clientResize.ts`'s `resizeImageFile()` draws an oversized photo to a canvas (capped at ~2000px on the long edge, preserving aspect ratio) and re-encodes it before `ImageUploadField` builds the upload `FormData`. SVG and GIF pass through untouched (vector / animated-frame formats a canvas redraw would break); a resize failure falls back to uploading the original file rather than blocking the upload. This is intentionally client-side only -- `next.config.mjs` opts out of `next/image` (`images: { unoptimized: true }`) because admins can paste arbitrary external image URLs, not just their own uploads, which doesn't fit `next/image`'s domain-allowlist model.
- **Hero background video.** `blocks/Hero/schema.ts`'s `backgroundVideo` is a plain `type: "url"` field (paste a direct MP4/WebM link), mirroring `blocks/DharmaMedia`'s existing paste-a-URL audio/video pattern rather than adding video upload support. `Hero.tsx` layers the background image (always rendered when set, acting as the fallback), an optional `<video autoPlay muted loop playsInline>` on top, and the existing dark overlay on top of both. `styles/globals.css`'s `.motion-safe-bg-video` rule hides the video layer under `@media (prefers-reduced-motion: reduce)` -- a pure CSS gate, so `Hero.tsx` stays a plain Server Component with no client-side JS needed to respect that preference.

## Preview-before-publish

Draft gating on every live route is slug-based and untouched by preview (`lib/pages.ts`'s `getPublishedPageBySlug`, and an inline published-only filter in `app/(site)/blog/[slug]/page.tsx`). Preview is a separate, **id-based**, staff-only route tree instead:

- `components/PageDocBody.tsx` and `components/BlogPostBody.tsx` hold the actual render JSX (heading + `BlockRenderer`, and the full blog `<article>`, respectively), extracted out of the live routes. Both the live route and the preview route render the same component, so preview can never drift from what a visitor would actually see post-publish.
- `app/(site)/preview/pages/[id]/page.tsx` and `app/(site)/preview/blog/[id]/page.tsx` call `getSessionUser()` (the same check `app/admin/(protected)/layout.tsx` uses) and `redirect("/admin/login")` if there's no session, then look the record up **by id** (`pagesStore.get(id)` / `postsStore.get(id)`) with no status filter, and render it with a `PreviewBanner`. Living under `app/(site)/...` (not `app/admin/...`) means these inherit `SiteHeader`/`SiteFooter`/theme CSS from `app/(site)/layout.tsx` automatically, which is the point -- preview should use the real site chrome. No new auth/token mechanism: a new tab in the same browser already shares the session cookie.
- `components/admin/PageBuilder.tsx` / `components/admin/BlogForm.tsx` link to `/preview/pages/${pageId}` / `/preview/blog/${postId}`, shown only once the record has an id (i.e. saved at least once).

## Design tokens for editorial accents

`styles/tokens.css` added `--radius-organic` (an asymmetric, hand-placed-feeling radius) and `--shadow-soft` (a warm, low-opacity shadow) alongside the original `--radius-card`, mapped into Tailwind as `rounded-organic`/`shadow-soft` the same way `rounded-card` is. These are applied selectively -- Quote Callout, Guru Spotlight, Text + Image Split, Card Grid, and Hero -- rather than site-wide, since `--radius-card` remains the uniform structural radius for buttons/inputs/containers. Brand colors (`primaryColor`/`secondaryColor`/`surfaceColor`, admin-editable via Theme & Colors) are untouched by this -- the new tokens are shape/shadow only, so an admin's saved color choices aren't fought by this pass.
