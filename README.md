# VonkProgramming

The source of [vonkprogramming.nl](https://vonkprogramming.nl): a personal website with a blog, projects,
experience, skills, education, a resume, a /now page and a contact form.

The frontend is a static SolidJS single-page app. A few PHP scripts handle blog views and comments, the
contact form and newsletter subscriptions. Everything is served by Apache on shared hosting.

Project rules for contributors and coding agents (file size, JSX nesting, imports, Tailwind tokens, icons,
SEO) are in [`agents.md`](agents.md).

## Stack

- SolidJS 1.9 with Solid Router and `@solidjs/meta`, plain JSX (no TypeScript), `@/` is an alias for `src/`
- Tailwind CSS 4 (colour tokens in `src/index.css`, dark mode via `[data-theme="dark"]`)
- Vite 6 with terser and gzip/brotli pre-compression
- PHP 8.2 with MySQL (PDO) for the API in `public/scripts/`, Apache with `public/.htaccess`
- ESLint 10 with `eslint-plugin-solid`
- Fuse.js for the fuzzy blog search on /blogs, so typos such as "kuberntes" still find the post. It is imported from
  `fuse.js/basic` (extended search is not used) in `src/utils/blog-search.js` and only ships in the lazy /blogs chunk
  (about 7.6 kB gzipped)

## Commands

Dependencies are managed with npm (`package-lock.json`); CI uses Node 24.

```bash
npm install                      # install dependencies
npm run dev                      # dev server on http://localhost:3000 (also: npm start)
npm run build                    # production build into dist/ (see "Build" below)
npm run serve                    # preview dist/ (Vite's server, ignores .htaccess)
npm run lint                     # ESLint, zero warnings allowed
npm run generate-sitemap         # rewrite public/sitemap.xml
npm run generate-static-content  # rewrite the homepage fallback content in index.html
npm run generate-feed            # write dist/feed.xml (part of build)
npm run prerender                # write the pre-rendered pages into dist/ (part of build)
```

The dev server proxies `/scripts` to `http://localhost:8080`. To use the PHP API locally, run the Apache,
PHP and MySQL containers with `docker compose up --build` (serves `dist/` on port 8080, phpMyAdmin on 8081,
database schema in `init.sql`). Without them the site works, only view counts, comments, the contact form
and subscribing fail.

## Project structure

```
index.html                 HTML shell: default <head> tags, theme script, homepage fallback content
public/                    copied as-is into dist/
  .htaccess                redirects, pre-rendered pages, compression, caching, SPA fallback, 404
  assets/images/           images (blogs/<post>/, projects/, ...)
  assets/svg/skills/       skill and language logos
  assets/pdf/              resume PDFs
  scripts/                 PHP API (blog.php, contact.php, subscribe.php, config.php)
  sitemap.xml              generated, committed
scripts/                   Node build scripts
  lib/                     shared helpers: data loader, feed, sitemap and pre-render HTML builders
src/
  index.jsx                routes (HomePage eager, every other page lazy) and app start
  pages/                   one thin component per route: data lookup, <SEO />, <Layout slot={...} />
  components/<feature>/    one component per file, ~120 lines at most
  components/Icons.jsx     every SVG icon
  data/                    content as named exports: blogs, projects, experience, skills, now, ...
  data/blog-content/       the text of each post, <slug>.jsx exporting `content`
  layouts/Layout.jsx       navbar, <main>, footer, cookie banner and subscribe popup
  utils/                   small pure helpers (dates, share images, blog search, related posts)
```

## Content

### Add a blog post

1. Add an entry at the top of `src/data/blogs.jsx` with the next `id`, `title`, `description`,
   `keywords`, `tags` (from `src/data/blog-tags.jsx`), `date` (`YYYY-MM-DD`), `link` (`/blogs/<slug>`)
   and `image`.
2. Add the same entry without `image` to `src/data/blog-previews.jsx` (the /blogs list and its search) and,
   to show it on the homepage, to `src/data/featured-blog-previews.jsx`.
3. Write the post in `src/data/blog-content/<slug>.jsx` as `export const content = () => (<>...</>)`.
4. Put its images in `public/assets/images/blogs/<post>/` as WebP with `width`, `height` and `alt` on
   every `<img>`; the first image at the top of a post gets `fetchpriority="high"`, all others
   `loading="lazy" decoding="async"`.
5. Add a `.jpg` copy of the post's `image` next to it (same name). Link previews use it as `og:image`;
   the build fails without it.
6. Run `npm run generate-sitemap` and `npm run generate-static-content` and commit the results.

The RSS feed, the pre-rendered page and the related posts pick the post up automatically.

### Add a project

Add it to `src/data/projects.jsx` (`title`, `description`, `thumbnail`, `githubUrl` and/or `liveUrl`,
`language`) and, to show it on the homepage, the same object to `src/data/featured-projects.jsx`. The
`language` needs a logo in `public/assets/svg/skills/<language>.svg`.

Thumbnails go in `public/assets/images/projects/` as 800x800 WebP in the style of the existing ones: a dark
navy background, a small coloured label above the project name in large bold type, a one-line subtitle and
a code window or diagram below.

### Update /now

Edit `src/data/now.jsx` and set `updated` to today. Keep it plain strings (no JSX): the sitemap and
pre-render scripts read it in Node.

### Images

Use WebP in `public/assets/images/` (PIL can convert: lossless for screenshots and diagrams, quality
80 to 90 for photos). Do not leave unused copies behind; the only `.jpg` files that must stay are the
`og:image` copies of blog images. Give every `<img>` an `alt` (`alt=""` when the image is decorative) and
`width`/`height` or a fixed aspect ratio.

## Build, SEO and pre-rendering

`npm run build` runs:

1. `vite build`: the app into `dist/`, with `.gz` and `.br` copies of the larger files
2. `scripts/generate-feed.mjs`: `dist/feed.xml`, an RSS 2.0 feed of every post (linked from the `<head>`,
   the /blogs page and the footer)
3. `scripts/prerender-pages.mjs`: for every blog post `dist/blog-pages/<slug>.html` and for every page
   `dist/route-pages/<page>.html`

Crawlers and link preview bots (LinkedIn, Slack, X, WhatsApp) do not run JavaScript, so without this every
URL would show the homepage's title and text. Each pre-rendered page is a copy of `dist/index.html` with the
page's own title, description, canonical URL, Open Graph and Twitter tags (`og:image` is the post's `.jpg`
or `public/assets/images/social-card.jpg`), plus the page's content as plain HTML inside `#app`. Titles and
descriptions come from each page's `<SEO />` props, the content from the same data files the app uses.

The app does not hydrate this HTML: `src/index.jsx` empties `#app` and renders the page, and `SEO.jsx`
removes the head tags marked `data-default` and sets its own. `public/.htaccess` serves
`blog-pages/<slug>.html` for `/blogs/<slug>` and `route-pages/<page>.html` for `/<page>`. The homepage is
`dist/index.html` itself; its fallback content is written into `index.html` by
`generate-static-content.mjs`.

These rewrites deliberately have no `RewriteCond %{DOCUMENT_ROOT}/... -f` check: on the production host
(Strato) `%{DOCUMENT_ROOT}` is not the folder the site is served from, so such a check never matches there
and the pre-rendered pages were never served. Without it, `/blogs/<unknown-slug>` still ends as a real 404:
the rewritten file does not exist, so Apache answers 404 and `ErrorDocument 404 /index.html` shows the
app's not-found page. Every page in the `route-pages` rewrite must exist, so `prerender-pages.mjs` fails
the build when the rewrite lists a page it did not write. The `.br`/`.gz` rules use `%{REQUEST_FILENAME}`,
which is the real file path on Strato too.

The scripts import the data files through `scripts/lib/load-src.mjs`, which maps `@/` to `src/` and loads
`.jsx` data as ES modules, so data that scripts read must not contain JSX (`info.jsx` does and is not
imported).

`public/sitemap.xml` is generated by `npm run generate-sitemap` from the routes in `scripts/lib/sitemap.mjs`
and the posts.

### Adding a route

Add it to `routes` in `src/index.jsx` (lazy). If it should be indexed, also add it to `STATIC_ROUTES` in
`scripts/lib/sitemap.mjs`, `ROUTE_PAGES` in `scripts/prerender-pages.mjs` and the `route-pages` rewrite in
`public/.htaccess`. A route without a pre-rendered page (like `/resume-pdf`) goes in the SPA fallback rule in
`.htaccess` instead; a route in neither returns a 404 status. Keep these lists in step.

## Deployment

Work happens on feature branches merged into `develop`; `master` is what is live. A push to `master` runs
`.github/workflows/publish.yml`: `npm ci`, lint, `npm audit`, generate the sitemap and the static content,
build, write `dist/scripts/config.php` from the repository secrets and upload `dist/` over
SFTP. `.github/workflows/npm-audit.yml` audits the dependencies every two hours and reports findings to
Telegram.
