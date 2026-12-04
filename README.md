# Website


## 1. Quick start (Local)

```bash
git clone https://github.com/maxxrichard/website.git
cd website
npm install
cp .env.example .env            # then edit ADMIN_EMAIL / ADMIN_PASSWORD / SESSION_SECRET
npm run setup                   # creates data/site.db, runs migrations, seeds all content
npm run dev                     # http://localhost:3000  (admin: http://localhost:3000/admin)
```

Production build:

```bash
npm run build
npm start        # runs the standalone server with .env loaded (scripts/start.mjs)
```

## 2. Site structure

The pages mirror the original Wix site one to one.

| URL | Content | Managed in admin under |
|---|---|---|
| `/` | Hero (name, title, social icons, tagline, photo/video), About Me with portrait, Recent Publications (the three entries marked *Highlight*), News list, Contact footer | Profile, Social links, Publications, News |
| `/about` | About Me text + talk photo, Experience, Education, Reviewing | Profile, Education, Experience, Reviewing |
| `/research` | Research Projects: intro + one card per project | Profile (intro), Projects |
| `/research/<slug>` | One page per project: details, links, image, related publications | Projects, Publications (project slug) |
| `/publications` | Publications by year with venue tags, Abstract / Paper / Code / Poster / Video pills and figures | Publications |
| `/teaching` | Teaching intro + course cards with images and term pills | Profile (intro), Teaching |
| `/media` | Media Coverage: alternating video + text entries | Profile (intro), Media |
| `/blogs` | Blog Posts: image + text entries (external or internal posts) | Profile (intro), Blog |
| `/contact` | Contact information, map and a contact form (messages are stored) | Profile, Messages |
| `/news` | Full news list (also shown on the home page) | News |
| `/admin` | CMS | — |

Header (logo + menu) and the black Contact footer are shared by every page and driven by **Profile & settings**
and **Social links**.

### Interactive features

- Home: full-screen dark hero with the talk video (`Profile → Hero video`, poster image as fallback; it has a pause button and stays paused under reduced motion or data saving), counters that count up, research directions in two groups (Methods and Domains), a project index whose picture follows the row under the pointer, selected publications that link to their paper, and the latest news.
- Research: an overview of project cards, filterable by research area. Every project has its own page at `/research/<slug>` with status, period, partners, links, its text and the publications linked to it.
- Publications: filter by type and year, live search, expandable abstracts, one-click **Copy citation** and **Copy BibTeX**, and a `#pub-<id>` anchor on every entry.
- About: experience and education as timelines, and the reviewing record as one row per year (select a venue to pick it out in every year).
- Contact: labelled form that keeps what was typed when a send fails.
- Everywhere: blocks rise in as they are scrolled to, a gold reading-progress bar, buttons that fill on hover, a back-to-top button, a full-screen menu on phones, visible keyboard focus and a skip link. Motion respects `prefers-reduced-motion`, and all content is visible without JavaScript.

### Design system

The public site uses Tailwind CSS v4 with [shadcn/ui](https://ui.shadcn.com) components in `src/components/ui/`, restyled to the
site's direction. All tokens (palette, type scale, spacing, radius, easing) live at the top of `src/app/site.css`: the site's
black, white and gold, set in Work Sans (light for headings, regular for text). Buttons are outlined and fill on hover. Sections switch ground with a
`dark` class; the tokens follow. The admin panel keeps its own stylesheet (`src/app/admin/admin.css`) and is not affected.

### Linking publications to projects, and the reviewing record

- **Publications → "Research project (slug)"**: enter a project's slug (for example `epopredict`) and the publication is listed on
  that project's page. The first links were set from the titles; check them under Publications in the admin.
- **Research areas** (admin, under the About group): each entry belongs to the *method* or the *domain* group and may carry a
  link, for example to a project page. They appear as "Methods" and "Domains" on the home and About pages.
- **Reviewing** (admin, under the About group): one entry per venue and year. Use the same venue spelling every year so the years
  line up in one row.

To check a change against awkward content, two development-only content sets are included:

```bash
npm run dev:worst   # http://localhost:3001 — long names, unbreakable addresses, missing files, 60 publications
npm run dev:empty   # http://localhost:3002 — every list empty, optional fields missing
```

They write to `data/worst.db` and `data/empty.db` and never touch `data/site.db`.

### Where to put files

`public/files/` is the folder for your own material — see `public/files/README.md`:

```
public/files/papers/    paper PDFs            →  /files/papers/<name>.pdf
public/files/posters/   posters               →  /files/posters/<name>.pdf
public/files/slides/    slides                →  /files/slides/<name>.pdf
public/files/cv/        CV                    →  /files/cv/<name>.pdf
public/files/images/    photos, figures, hero video (.mp4)
```

Enter the resulting path (for example `/files/papers/sacnn.pdf`) in the matching admin field (Paper URL, Poster URL,
Figure, …) and the pill/figure appears on the site. The admin upload button is an alternative that stores files in
`public/uploads/` (or Vercel Blob).

The images of the current site live in `public/images/site/` (extracted from page screenshots). Replace them with
the originals under the same names to upgrade their quality.

## 3. Admin panel

- Login at `/admin/login` with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the environment. Sessions are signed
  HttpOnly cookies (7 days) using `SESSION_SECRET`.
- Every content type has a list (search, visibility toggle, delete) and a form (create/edit).
- **Images / PDFs** can be uploaded from any image field (stored in `public/uploads`, max 15 MB). You can also
  paste an external URL.
- **Markdown** is supported in About me, project descriptions, blog posts and news bodies.
- Author lists: wrap your own name in double asterisks (`**Rahman, M.R.**`) to render it bold.
- **Messages** from the contact form are listed under *Messages* with read/unread state.

## 4. Configuration (`.env`)

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | `file:./data/site.db` (default) or a libSQL/Turso URL such as `libsql://xyz.turso.io` |
| `DATABASE_AUTH_TOKEN` | Only for remote libSQL/Turso |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin credentials |
| `SESSION_SECRET` | Long random string signing the admin cookie (`openssl rand -hex 32`) |
| `SITE_URL` | Public URL, used for metadata, canonical links, `robots.txt` and `sitemap.xml` |
| `GOOGLE_SITE_VERIFICATION` | Optional; Google Search Console HTML-tag verification code (see §7) |
| `UPLOAD_DIR` | Optional, defaults to `public/uploads` |
| `BLOB_READ_WRITE_TOKEN` | Optional; when set (Vercel Blob) uploads go to Blob storage instead of local disk. Public and private stores both work; private files are served via `/blob/…` |
| `BLOB_ACCESS` | Optional; `public` or `private` to skip the automatic store-type detection |
| `AUTO_SEED` | Optional; `false` disables automatic seeding of an empty database |

## 5. Database

Schema: `src/db/schema.ts`. Tables: `profile`, `social_links`, `education`, `experience`, `research_areas`,
`projects`, `publications`, `news`, `blog_posts`, `press`, `teaching`, `reviewing`, `messages`.

```bash
npm run db:generate   # create a new migration after editing the schema
npm run db:migrate    # apply migrations
npm run db:seed       # (re)load the full seed content – replaces content tables, keeps messages
npm run db:reset      # delete the DB and start over
```

The seed (`scripts/seed.ts`) contains the complete content of the site. Everything can afterwards be edited in the
admin panel; the DB is the source of truth.

## 6. Hosting and connecting your domain

### Vercel

The app initialises itself: on the first request it runs the database migrations and, if the database is empty,
loads the full site content. So a plain "Import Git Repository" deploy works immediately.

1. Import the repository in Vercel (framework: Next.js, no build settings to change).
2. Set the environment variables `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET` and `SITE_URL`.
3. **Make the database permanent.** Vercel's filesystem is read-only, so without a database URL the site runs from a
   temporary SQLite copy in `/tmp`: pages work, but admin edits are lost whenever the function restarts (the admin
   shows a warning). Create a free [Turso](https://turso.tech) database and set
   `DATABASE_URL=libsql://<name>-<org>.turso.io` and `DATABASE_AUTH_TOKEN=<token>` in Vercel, then redeploy. The app
   migrates and seeds the Turso database automatically on the first request.
   ```bash
   # with the Turso CLI
   turso db create maxxrichard-site
   turso db show maxxrichard-site --url
   turso db tokens create maxxrichard-site
   ```
4. **Uploads.** Add a Vercel Blob store to the project (Storage → Blob). Vercel injects `BLOB_READ_WRITE_TOKEN`
   and the admin upload button then stores images and PDFs in Blob. Without it you can still paste image URLs.
5. Add `maxxrichard.com` and `www.maxxrichard.com` under *Project → Settings → Domains* and create the DNS records
   Vercel shows (an `A` record for the apex and a `CNAME` for `www`). Set the one that is **not** in `SITE_URL`
   to "Redirect to" the other, so search engines index a single copy of the site. `SITE_URL` must name the domain
   that is *not* redirected (e.g. `https://www.maxxrichard.com` when the apex redirects to `www`); otherwise the
   canonical links and sitemap point at a redirecting address. On self-hosted deployments (Docker/VPS) the app
   applies this redirect itself based on `SITE_URL`; on Vercel it leaves it to the domain settings.

## 7. Getting the site listed on Google

A new domain is not indexed automatically; Google only knows about it after it has discovered it. The site already
serves everything Google needs (`robots.txt`, `sitemap.xml`, canonical URLs, Open Graph tags and schema.org
`Person` structured data that links to the social/scholar profiles). What remains is a one-time setup:

1. **Make sure `SITE_URL` is set** in production (`https://www.maxxrichard.com`). Without it the sitemap and
   canonical links fall back to the `*.vercel.app` deployment URL and Google indexes the wrong host.
   Check `https://www.maxxrichard.com/sitemap.xml` and `https://www.maxxrichard.com/robots.txt` in a browser.
2. **Make sure the site is publicly reachable**: in Vercel, *Settings → Deployment Protection* must be off for the
   production deployment (Vercel Authentication / password protection blocks Googlebot). `curl -I` on the
   homepage must return `200`, not `401`.
3. **Add the site to [Google Search Console](https://search.google.com/search-console)** as a *Domain* property
   (`maxxrichard.com`). Verify by adding the TXT record Google shows to the domain's DNS (at the registrar, or in
   Vercel → Domains if Vercel manages the DNS). Alternatively add a *URL prefix* property and verify with the
   HTML-tag method by setting `GOOGLE_SITE_VERIFICATION` to the code from the `content="…"` attribute and redeploying.
4. In Search Console open **Sitemaps** and submit `https://www.maxxrichard.com/sitemap.xml`.
5. Use **URL inspection** on `https://www.maxxrichard.com/` and click **Request indexing**. Repeat for the main
   pages (`/about`, `/publications`, `/research`).
6. **Link to the site from profiles Google already indexes** (Google Scholar homepage field, LinkedIn, GitHub
   profile, ORCID, DFKI and Saarland University staff pages). These links are what makes the site rank for the
   name rather than just appear in the index.
7. Optional: verify the site in [Bing Webmaster Tools](https://www.bing.com/webmasters) (it can import the Search
   Console property), which also feeds DuckDuckGo.

Indexing typically takes a few days to a few weeks after step 5; Search Console → *Pages* shows the progress.

**Site name and logo in Google results.** Google shows the site name from the `WebSite` structured data and
`og:site_name` on the home page (both are the profile's full name) and the logo from the favicon. To change the
logo, replace `public/favicon.ico`, `public/icon-192.png`, `public/icon-512.png` and `public/apple-touch-icon.png`
with a square image (at least 48×48, ideally 512×512, the same picture in every file) and redeploy. After any
change to these, open Search Console → URL inspection for the home page and click *Request indexing*; Google
updates the site name and favicon on its next crawl, which can take a few days to weeks.

## 8. Project layout

```
src/app/(site)/        public pages (home, about, research, publications, teaching, media, blogs, contact, news)
src/app/admin/         CMS (login, dashboard, generic resource list/form, profile, messages)
src/app/api/upload     image/PDF upload endpoint (admin only)
src/components/        header, footer, social icons, publication entry, contact form
src/db/                Drizzle schema + client
src/lib/               auth, queries, markdown helpers, resource (CMS form) definitions
scripts/               migrate.ts, seed.ts, seed-if-empty.ts
drizzle/               SQL migrations
public/images/site     site images (portrait, hero, logo, project/teaching/publication figures)
public/files           your papers, posters, slides, CV and pictures
```

To add a new field to a content type: edit `src/db/schema.ts`, run `npm run db:generate && npm run db:migrate`,
then add the field to `src/lib/resources.ts` (admin form) and render it in the page component.

