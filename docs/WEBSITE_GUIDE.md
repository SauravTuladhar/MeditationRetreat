# Website Guide

An overview of what visitors see on the public website, and which admin screen controls each part. For step-by-step admin instructions, see [`ADMIN_USER_GUIDE.md`](ADMIN_USER_GUIDE.md).

## Site structure

| Page | Address | Purpose |
|---|---|---|
| Home | `/` | First impression: welcoming banner, a featured quote, the upcoming retreat schedule, featured teachings, and a donation prompt |
| Teachers | `/teachers` | Profiles of the guiding teacher(s)/resident instructors — bio, lineage, and a featured quote for each |
| About | `/about` | Mission and tradition, the daily practice timetable, core values, and frequently asked questions |
| Teachings & Media | `/blog` | Blog posts, reflections, announcements, and Dharma talks, filterable by tag and paginated |
| (individual post) | `/blog/post-title` | The full post, with its cover image, tags, an optional audio/video player, and the body text |
| Gallery | `/gallery` | Photo albums (e.g. Meditation Hall, Retreats, Nature/Campus) with click-to-enlarge viewing |
| Contact | `/contact` | Address, visiting hours, phone, email, a map note, and an inquiry form visitors can submit (messages appear in the admin's **Contact Inquiries** section) |
| Donations | `/donations` | An online donate link, and bank transfer details with one-click copy buttons, plus a QR code |
| Any custom page | `/your-page-name` | Pages staff create from scratch in Pages & Layouts |

Every page's visibility and position in the navigation menu (header, footer, both, or hidden) is controlled from **Pages & Layouts** in the admin — see the Admin User Guide.

## How each page's content is controlled

- **Home, Teachers, About, Contact, Gallery, and any custom page** are built from **blocks** — reusable content sections (a banner, a photo+text section, a quote, etc.) that staff arrange in **Pages & Layouts**. Editing one of these pages means opening it there and editing its blocks directly.
- **Teachings & Media (blog)** content is managed from the **Blog & Dharma Media** admin section — each post there appears automatically in the blog list and at its own address.
- **Donations** content (bank details, QR code, donate link) is managed from the **Donations** admin section — the public page always shows the current saved values.
- The **Upcoming Retreats & Sessions** section (shown on Home) pulls live from **Retreats & Sessions** — add a retreat there and it appears automatically, no page editing needed.
- The **Daily Practice Timetable** section (shown on About) pulls live from **Daily Timetable** — edit a row there and it updates everywhere it's shown.
- Colors, fonts, and overall look are controlled sitewide from **Theme & Colors** — one change updates every page at once.
- The organization name and logo shown in the header, footer, and browser tab titles are controlled from **Branding**.
- Navigation labels and other short wording are controlled from **Site Text / Labels**.

## What visitors can do

- Browse all public pages and filter/paginate through blog posts by tag.
- See which page they're currently on highlighted in the navigation menu.
- On mobile, scroll with the header pinned in place for easy access to the menu; on larger screens, a back-to-top button appears after scrolling down and jumps back to the top of the page.
- See a looping background video on the Home banner if staff have set one (it falls back to a still image automatically, including for visitors with "reduce motion" turned on — see below).
- Click any gallery photo to view it larger (keyboard arrow keys move between photos, Escape closes it).
- Play embedded audio/video Dharma talks directly in the browser.
- Submit a message through the Contact page's inquiry form, and see the actual reason if a submission fails (e.g. a required field was missing) rather than a generic error.
- Copy bank transfer details with one click on the Donations page.
- Use the site comfortably on a phone, tablet, or desktop — every page is responsive.
- Use the site with a keyboard alone or a screen reader — every page has a "skip to content" link, labeled form fields, and visible focus indicators.
- Visitors with "reduce motion" turned on in their device settings will not see animations like fades or hover transitions — the site respects that setting automatically.

## What visitors never see

- Draft blog posts or draft pages — these only become visible once a staff member publishes them. Signed-in staff can still check a draft's appearance before publishing via the **Preview ↗** link in Pages & Layouts / Blog & Dharma Media (see the Admin User Guide) — this only works for someone already signed into the admin, in any browser tab.
- Archived retreats — these stay in staff records but drop off the public "upcoming" list.
- The admin area itself (`/admin`) — it requires the center's admin password to enter.
