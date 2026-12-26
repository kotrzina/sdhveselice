# Architecture

Next.js 16 (pages router, Turbopack) with `output: "export"` (`next.config.js`): `next build` writes a fully
static site to `out/`. No server, no API routes, no runtime data. React-Bootstrap for layout and components.
All visible text is Czech.

## Pages

| URL | File | Data |
|---|---|---|
| `/` | `pages/index.tsx` | static history text + 3 newest articles (`ArticleBar`) + `EventsPanel` |
| `/novinky/<n>/` | `pages/novinky/[page]/index.tsx` | all articles, newest first, 10 per page |
| `/clanek/<slug>/` | `pages/clanek/[slug]/index.tsx` | one article |
| `/akce/` | `pages/akce/index.tsx` | `data/events.ts` |
| `/zavody/` | `pages/zavody/index.tsx` | `getRacesArticles()`: articles published on or before 2013-07-11 (results of the 1996–2010 races) |
| `/vybor/` | `pages/vybor/index.tsx` | committee members, hardcoded in `getStaticProps` |
| `/kontakty/` | `pages/kontakty/index.tsx` | contacts, hardcoded in the component |
| `/fotoarchiv/` | `pages/fotoarchiv/index.tsx` | how to register into the photo archive (Kukátko, `fotky.kotrzina.cz`); URL and Tomáš's contact hardcoded |
| any unknown URL | `pages/404.tsx` | static; exported as `out/404.html`, which Cloudflare Pages serves with status 404 |

Navigation lives in `components/Header/Header.tsx`. `NavItem` marks the active item (class `active` and
`aria-current="page"`); "Novinky" is active on `/clanek/*` too. The menu is on one line from 1200 px (`expand="xl"`)
and collapses under the hamburger below that; the media query in `Header.module.css` must match. Another or a longer
item may not fit at 1200 px (`nav.cy.js` checks it).

`trailingSlash: true`, so every page is `<path>/index.html` and internal links must end with `/`.

`public/_redirects` (Cloudflare Pages format, copied to `out/`) sends `/novinky` and `/clanek`, which have no page of
their own, to `/novinky/1/`. Local `serve out` ignores this file.

## Page shell

- `pages/_document.tsx` sets `<html lang="cs">`.
- `pages/_app.tsx` wraps every page in `Header`, `<main class="main">` and `Footer` (`<footer>`).
- The year in the footer is the build year (`BUILD_YEAR` from `next.config.js`) in the static HTML and the visitor's
  current year after hydration (`useToday`).

## Page head, share previews and sitemap

- Every page renders `<Seo title description path …/>` (`components/Seo/Seo.tsx`) exactly once instead of its own
  `<Head>`. It writes the title, description, canonical URL and the Open Graph and Twitter tags used for previews of
  shared links. `SITE_URL` is `https://sdhveselice.cz`; `path` must have a trailing slash.
- `path={null}` is for the 404 page: `noindex`, no canonical URL. Next.js adds no `noindex` to the exported page itself.
- `image` is a path in `public/`; the default is `/gallery/okrsek_2026/thumb.webp`.
- Articles use `getImage()`, `getPreheader()` as the description and the publish date as `article:published_time`
  (omitted for race articles). `getDescription()` in `pages/clanek/[slug]/index.tsx` makes a sentence from the title
  when the preheader is empty.
- After `next build`, `yarn build` runs two scripts over `out/` (shared code in `scripts/out-pages.mjs`, which has its
  own copy of `SITE_URL`): `scripts/sitemap.mjs` writes `out/sitemap.xml` with every page except the 404, and
  `scripts/check-seo.mjs` fails the build when a page lacks one of these tags, its share image does not exist or two
  pages have the same title. A new page gets into the sitemap on its own.
- `public/robots.txt` points to the sitemap.

## Articles

- One file per article: `articles/ArticleYYYYMMDD.tsx`, exporting `class ArticleYYYYMMDD extends Article`
  (`articles/Article.tsx`). The class must be named exactly like the file.
- **Discovery is automatic.** `articles/ArticleList.tsx` loads every file matching `Article\d{8}.tsx` via
  `require.context` (supported by Turbopack and webpack; type in `require-context.d.ts`). There is no list to
  maintain. A file whose class name does not match fails the build with a clear error.
- The filename date is only an identifier. Order and display use `getPublishDate()`. They often match, but
  an invitation is dated by the event itself, not by the day it was published, and
  an invitation rewritten into a report keeps its filename and gets a new publish date
  (e.g. `Article20260417.tsx` is dated 2026-06-14).
- **The publish date is visible** on the homepage, on `/novinky/` and under the article's `<h1>`:
  `formatArticleDate()` (`articles/articleDate.ts`) makes `{iso, label}` in `getStaticProps` and
  `components/ArticleDate/ArticleDate.tsx` renders it as `<time>`. Race articles (`isRaceArticle()`) have artificial
  dates that only set their order, so their pages pass `date: null` and show none.
- `getSlug()` is the URL (`/clanek/<slug>/`) and must be unique; a duplicate fails the build
  (`duplicate article slug "…"`). `getArticleBySlug()` throws on a miss, which fails the build too.
- **Use `ArticleList.tsx` only in `getStaticProps`/`getStaticPaths`** and pass plain objects to the component.
  Calling `getArticles()` in a component ships the code of all articles to the browser.
- `getImage()` is the thumbnail on `/novinky/`; `getPreheader()` is the teaser on `/novinky/` and on the
  homepage. Both are also used for the preview of a shared link.

### Rendering gotcha

`pages/clanek/[slug]/index.tsx` renders `getContent()` with `renderToStaticMarkup` at build time and injects
the HTML with `dangerouslySetInnerHTML`. So article content is **static HTML only**: no hooks, no state, no
event handlers, no `next/link` behaviour (plain `<a>` is fine). Interactivity comes from outside:
`components/Lightbox/Lightbox.tsx` attaches click handlers to every `.gallery a` in the article after mount.

### Lightbox

`components/Lightbox/Lightbox.tsx`, styles `.lightbox-*` in `styles/globals.css`:

- The photo URL is the link's `href`. Numbering runs across all galleries of the article.
- Only a plain left click (or Enter) opens it. Clicks with Ctrl, Cmd, Shift or Alt stay with the browser, and before
  hydration or without JavaScript the link simply opens the image file.
- It is a modal dialog (`role="dialog"`): focus goes to "Zavřít", Tab cycles through its buttons, closing returns
  focus to the link that opened it.
- Controls: arrow keys, buttons, horizontal swipe with one finger (at least 50 px), Escape or a click on the
  background to close. A click that a browser sends right after a swipe is ignored.
- The previous and next photo are preloaded while it is open.

### Components usable inside articles

- `components/Gallery/Gallery.tsx` — `<Gallery title="Fotky" srcs={[...]}/>`, 3 columns, uniform 3:2 tiles
  (`.gallery img` in `styles/globals.css`: `object-fit: cover`, `object-position: 50% 30%`), lightbox on click.
  Default title is `"Galerie:"`. Each photo is a link to its file labelled `Zvětšit fotku {n} z {total}`, counted
  within that gallery; the `<img>` inside has an empty `alt`, because the link carries the name.
- `components/Video/Video.tsx` — `<Video src="https://www.youtube.com/embed/<id>" title="Video:"/>`, 16:9 iframe
  under an `<h2>` with the title; the iframe gets the same `title` without the trailing colon.
- Plain HTML: `<p>`, `<ul>`, `<strong>`, `<a href>`, `<h2>`, `<table>`, `<img>`.

## Events calendar

`data/events.ts` exports `events2026: EventItem[]` (`dateLabel`, `title`, `link | null`, ISO `date`). Used by
`components/EventsPanel/EventsPanel.tsx` (homepage) and `pages/akce/index.tsx`. Past events are greyed out on
the client: `hooks/useToday.ts` returns the visitor's local date, and `null` in the static HTML, which therefore
shows nothing as past. The year is hardcoded in the
export name and in headings; see [tasks/events-calendar.md](tasks/events-calendar.md).

## Static files

- `public/articles/` — article cover images (one per article, flat, `<event>_<year>.webp`).
- `public/gallery/<event>_<year>/` — galleries: `1.webp … N.webp` + `thumb.webp` (used as the cover).
- `public/vyrocni_zpravy/` — annual report PDFs.
- `public/images/` — site images (background etc.).

Older content is jpg/png; everything new is webp. Images are plain `<img>` / react-bootstrap `Image`, not
`next/image` (the `imgix` loader in `next.config.js` is a dummy needed by static export).

## Styling

`styles/globals.css` holds CSS variables (colours, shadows) and shared classes (`.contentCard`, `.gallery`,
`.articleContent`, `.tableWrapper`). Components use CSS Modules next to them. Fonts are self-hosted in
`styles/fonts/`.

## Tests

Cypress e2e in `cypress/e2e/`, run against the built site (`yarn start:ci` = build + `serve out` on :3000):

- `nav.cy.js` — menu active states, brand link, one-line menu at 1200 px, hamburger at 1000 px, 404 page.
- `dates.cy.js` — publish date on an article and in the news list, no date on a race article.
- `lightbox.cy.js` — opening, keyboard, focus, swipe and closing of the lightbox. A click before hydration would
  leave the page, so `visitHydrated()` waits until the lightbox handles clicks.
- `events.cy.js` — calendar on homepage and `/akce/`; **asserts concrete 2026 events**, so it changes with
  the calendar.
- `walkthrough.cy.js` — clicks through all race pages and **visits every article** from every `/novinky/`
  page, checking it has an `<h1>`. A broken article shows up here.
