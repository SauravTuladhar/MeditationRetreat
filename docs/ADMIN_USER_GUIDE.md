# Admin User Guide

This guide is for center staff managing the website's content. No coding knowledge is needed — everything here is done by clicking buttons and filling in forms at `/admin`.

## Logging in

1. Go to `yoursite.com/admin` (replace `yoursite.com` with your actual site address).
2. Enter your email and password and click **Sign In**. Each staff member has their own account — see "Users & My Account" below if you need one created.
3. You'll land on the **Dashboard**, which shows a quick snapshot: how many posts are published, how many are still drafts, upcoming retreats, published pages, gallery photos, and new (unread) contact inquiries.

You'll stay logged in for 12 hours, then you'll need to sign in again. Click **Log out** in the top-right corner any time you want to end your session early (e.g. on a shared computer).

> If you see a page saying **"Admin setup required"** instead of a login form, the site hasn't been configured with a real session secret yet — an administrator needs to set `SESSION_SECRET` in the hosting platform's settings first. See `docs/CLIENT_SETUP_AND_DEBUGGING.md`.

The sidebar on the left (or the row of links at the top on a phone) gets you to every section:

- Blog & Dharma Media
- Retreats & Sessions
- Daily Timetable
- Pages & Layouts
- Media / Gallery
- Donations
- Contact Inquiries
- Branding
- Theme & Colors
- Site Text / Labels
- My Account
- Users (Owners only)

Whichever section you're currently in is highlighted in the sidebar, so it's always clear where you are.

Click **View site ↗** at any time to open the public website in a new tab and see your changes.

---

## Blog & Dharma Media

Use this for teachings, reflections, announcements, and recorded Dharma talks.

**To write a new post:**
1. Blog & Dharma Media → **New Post**.
2. Fill in:
   - **Title** — the post headline. The URL slug fills in automatically from the title; you can edit it if you want a different web address.
   - **Cover image** — click "Choose File" to upload a photo, or paste an image address instead.
   - **Summary** — a one or two sentence teaser shown in the blog list.
   - **Body** — the main text. Leave a blank line between paragraphs. You can use `**bold**`, `*italic*`, `[link text](https://...)`, and a line starting with `# ` for a heading.
   - **Audio/video Dharma talk URL** (optional) — paste a direct link to a recording to add a playable audio/video player under the post.
   - **Tags** — comma-separated words visitors can filter by (e.g. `practice, beginners`).
   - **Publish date** — controls the order posts appear in (newest first).
3. Click **Save as Draft** to save without showing it on the site yet, or **Publish** to make it live immediately. Once saved, click **Preview ↗** to open it in a new tab exactly as visitors will see it — useful for checking a draft before publishing.

**To edit, publish/unpublish, or delete a post:** go to Blog & Dharma Media, find it in the list, and use the buttons on the right. Unpublishing a post keeps it saved but hides it from visitors — handy if you want to pull something down temporarily without losing the writing.

---

## Retreats & Sessions

This controls the schedule shown in the "Upcoming Retreats & Sessions" section of the website.

**To add a retreat:**
1. Retreats & Sessions → **New Retreat**.
2. Fill in the title, start/end dates, guiding teacher, format (Silent / Guided / Online / In-Person), any capacity notes, and a registration or inquiry link.
3. Click **Save**.

**To reorder retreats:** use the ↑ / ↓ buttons next to each one. This controls the order they appear in on the website.

**To remove a retreat from the public "upcoming" list without deleting it:** click **Archive**. Archived retreats stay in your records (useful for past retreats you want to keep track of) but no longer show to visitors. Click **Unarchive** to bring one back.

**To permanently remove one:** click **Delete** and confirm. This cannot be undone.

---

## Daily Timetable

This is the table of daily activities shown on the About page.

- Click **Add Row** to add a new time slot.
- Type directly into the Time, Activity, and Note boxes — each field saves automatically as soon as you click away from it (no save button needed).
- Use ↑ / ↓ to reorder rows, or **Delete** to remove one.

---

## Pages & Layouts

This is the most flexible part of the admin — it's how you build and edit page content using reusable "blocks" (a banner, a photo gallery, a quote, a FAQ list, etc.) without touching any code.

**Editing an existing page** (Home, Teachers, About, Contact, Gallery, or any custom page):
1. Pages & Layouts → find the page → **Edit**.
2. At the top, you can change the page's **Title**, where it shows in navigation (**Show in navigation**), and whether it's **Draft** or **Published**.
3. Below that is the list of **Blocks** that make up the page. Click a block's name to expand it and edit its content (headings, text, images, links — whatever that block type has).
4. Use ↑ / ↓ to reorder blocks, or **Remove** to delete one.
5. To add something new to the page, pick a block type from the dropdown at the bottom and click **Add Block**.
6. Click **Save Page**, then click **Preview ↗** to open the page in a new tab exactly as visitors will see it — handy for checking a draft before you publish it. (Preview only shows what was last saved, so save first if you've made changes.)

> Note: **Blog** and **Donations** use their own fixed layouts (because they need special features like post filtering and bank-detail copy buttons) — you'll see a note saying so instead of a block list when you open them. You can still change their title, status, and navigation placement here; manage their actual content from the **Blog & Dharma Media** and **Donations** sections instead.

**Creating a brand new page:**
1. Pages & Layouts → **New Page**.
2. Pick a starting layout (a blank page, a simple landing page, or a teaching/teacher spotlight layout) and click **Continue**.
3. Fill in the title, slug (its web address), and blocks as above, then **Save Page**. Leave it as **Draft** until you're ready to make it live, and set where it should appear in navigation.

### Available block types

| Block | Good for |
|---|---|
| Hero Banner | A big welcoming image/heading at the top of a page, with an optional button |
| Text + Image Split | A paragraph of text next to a photo |
| Guru Spotlight | One teacher's photo, bio, title, and a featured quote |
| Upcoming Retreats & Sessions | Automatically shows your current retreat schedule |
| Daily Timetable | Automatically shows your daily schedule |
| Dharma Audio/Video Media | A standalone audio/video player with a description |
| Card Grid | A row of photo cards (e.g. featured teachings, core values) |
| Gallery Grid | Photos from one album, or all albums, with click-to-enlarge |
| Quote / Teaching Callout | A single large featured quote |
| Donation Block | A short "Support Us" teaser linking to the full Donations page |
| Contact / Location Block | Address, hours, phone, email, and a map note |
| FAQ / Schedule List | A list of question-and-answer items |

Hero Banner can also take an optional **background video URL** (a direct link to an MP4/WebM file) instead of a plain background image — it plays muted and looped, and automatically falls back to the background image if left blank, if the video fails to load, or for visitors who have "reduce motion" turned on.

**Picking images:** anywhere you see an image field (block images, the logo in Branding, the QR code in Donations), click **Choose from gallery** to pick a photo you've already uploaded to Media / Gallery, instead of uploading or pasting a URL again. Uploaded photos are also automatically resized/compressed to a reasonable size, so a large phone photo doesn't bloat the page.

---

## Media / Gallery

This is where you upload and organize photos into albums (e.g. "Meditation Hall," "Retreats," "Nature/Campus").

1. Type a name and click **Add Album**.
2. Under an album, click **Choose File** to upload a photo, then **Add to Album**.
3. Click the **✕** on a photo's corner to remove it, or **Delete Album** to remove the whole album and its photos.
4. Each album shows an **Album ID** — copy this into a "Gallery Grid" block (in Pages & Layouts) to display that specific album on a page. Use `all` to show every album.

---

## Donations

Update everything shown on the public Donations page:

- **Intro text** — the explanation shown at the top of the page.
- **External donate link** — a link to an outside payment/donation service, if you use one.
- **QR code image** — upload a photo of your donation QR code.
- **Bank Transfer Details** — account name, bank name, account number/IBAN, branch/SWIFT code, and an optional reference note. Visitors can click a "Copy" button next to each field.

Click **Save** when done.

---

## Contact Inquiries

Every message a visitor submits through the Contact page's inquiry form lands here. If this deployment has email notifications set up, you'll also get an email as soon as one arrives — otherwise, check this section regularly, the same way you'd check an inbox.

- New messages are highlighted and marked **(new)**. The sidebar and Dashboard also show a count of unread messages.
- Click the sender's email address to reply directly from your own email program.
- Click **Mark Read** / **Mark Unread** to track which messages you've handled.
- Click **Delete** to permanently remove a message once you're done with it.

---

## Branding

Controls the organization name and logo shown in the website's header, footer, and browser tab titles.

- **Organization name** — the text shown wherever a logo isn't set, and used in page titles.
- **Logo** — click "Choose File" to upload one, or paste an image address instead. Leave it blank to show the text name instead of an image in the header.

Click **Save**. Changes appear on the public site on the very next page load — no rebuild or redeploy needed.

---

## Users & My Account

**My Account** (anyone): change your own password here any time.

**Users** (Owners only): manage who can log in.

- **Add User** — set their email, a temporary password (tell them to change it from My Account after signing in), and a role:
  - **Owner** — full access, including managing other users.
  - **Editor** — full access to every content screen, just not this Users page.
- **Make Owner / Make Editor** — change an existing user's role.
- **Reset Password** — set a new temporary password for someone who's locked out.
- **Delete** — remove an account entirely. You can't delete or demote the last remaining Owner, so there's always at least one person who can manage accounts.

---

## Theme & Colors

Change the look of the entire website from one place — no need to update every page individually.

- **Primary color**, **Secondary / accent color**, and **Surface / background tint** — click the color swatch to pick a color, or type a hex code (like `#5b7a63`) directly.
- Next to each color, a badge shows whether text will stay easily readable on that color. Don't worry if it says "low contrast" — the site automatically switches text to black or white wherever needed so nothing becomes unreadable; the badge is just a heads-up.
- **Font style** — choose between a few overall font looks.
- Click **Save Theme** to apply your changes across the whole site, or **Reset to Default Theme** to undo everything back to the original look.

---

## Site Text / Labels

This controls small bits of wording used around the site — navigation names, button text, and similar labels. Edit any value and click **Save**. This does not affect page content (blog posts, pages, etc.) — those are edited in their own sections above.

---

## Tips & troubleshooting

- **A page looks like it's missing a section, with a small dashed box instead:** that block's content needs attention — open the page in Pages & Layouts and check that block's fields are filled in correctly, then save again.
- **I unpublished something by mistake:** nothing is deleted when you unpublish — just find it in its list and flip it back to Published.
- **I need to log in again unexpectedly:** your session automatically expires after 12 hours for security; just sign in again.
- **A photo won't upload:** check the file is a common image format (JPG, PNG, WEBP, GIF, or SVG) and under 8MB.
- **An action didn't seem to do anything:** if a save, delete, archive, or similar action fails (e.g. your session expired, or a required field was missing), a red message now explains what went wrong — it appears near the top of the page. Try the action again after addressing the message, or sign in again if it says you're no longer authenticated.
