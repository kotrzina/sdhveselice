# New article

## Steps

1. Branch from fresh upstream ([workflow.md](../workflow.md)).
2. Create the file: `corepack yarn article YYYY-MM-DD` (date optional, default today) writes
   `articles/ArticleYYYYMMDD.tsx` from `articles/ArticleTemplate.tsx.template` with the class name and
   `getPublishDate()` filled in. Date = the event date, for a report and an invitation alike (last day for a range). It
   refuses to overwrite an existing file; then pick another free date close to it (the filename is only an
   identifier) and fix `getPublishDate()` by hand. Copying a recent article is fine too — rename file and class.
3. Fill in the getters (see the reference below). Nothing else needs registering — `ArticleList.tsx` finds the
   file on its own.
4. Images: a cover in `public/articles/` or a gallery in `public/gallery/<event>_<year>/`
   ([photos.md](photos.md)).
5. If the event is in the calendar, set its `link` to `/clanek/<slug>/` in `data/events.ts`
   ([events-calendar.md](events-calendar.md)).
6. `corepack yarn lint`, `corepack yarn check:images` and `corepack yarn build`; check the new route is in the build output and look at
   `out/clanek/<slug>/index.html` (or the dev server).
7. `git checkout next-env.d.ts`, commit (`Add article: <English title>`), push, open the PR.

## Getter reference

```tsx
import {Article} from "./Article";
import {ReactElement} from "react";
import {Gallery} from "../components/Gallery/Gallery";   // only if used

export class Article20261003 extends Article {
    getTitle(): string { return "Strašidelný les 2026" }            // h1 + <title>, unique
    getSlug(): string { return "strasidelny-les-2026" }             // /clanek/<slug>/, unique
    getImage(): string { return "/gallery/strasidelny_les_2026/thumb.webp" }  // thumbnail on /novinky/ + share preview
    getPreheader(): string | null { return "V sobotu 3. října 2026 …" }      // teaser, 1–2 sentences
    getContent(): ReactElement { return (<> … </>) }
    getPublishDate(): Date { return new Date(2026, 9, 3) }          // month is 0-based!
}
```

- **`new Date(y, m, d)` month is 0-based**: October = 9, November = 10. The most likely mistake here, and the date
  is visible on the site (homepage, `/novinky/`, under the article title), so check it in the built page.
- Slug: lowercase ASCII, no diacritics, words joined by `-`, usually ends with the year
  (`paleni-carodejnic-2026`, `valna-hromada-za-rok-2025`). Never change the slug of a published article —
  the calendar, other articles and outside links point to it.
- Preheader: complete sentence(s) with date and place; it is what people see in the list, in the preview of a shared
  link (Facebook, WhatsApp) and in search results. Don't leave it empty.
- Image: also the picture in the preview of a shared link.
- Title: two articles with the same title fail the build (`scripts/check-seo.mjs`), so add the year.

## Content conventions

- Czech, informal but tidy; the club writes as "my" (náš sbor). Thank the organisers/helpers at the end of a
  report.
- Use `&nbsp;` between a number and its unit or in dates/times (`2.&nbsp;ledna&nbsp;2027 v&nbsp;18:00`) and
  after one-letter prepositions (`v&nbsp;sále`).
- JSX trims line breaks next to tags, so a space before an inline tag at the start of a line needs `{" "}`:
  ```tsx
  ... připravují holky ze spolku
  {" "}<strong>Veselická kaplička</strong>.
  ```
- Invitations: a short paragraph + a `<ul>` with **Kdy:** / **Kde:** (and program if any).
- Content is static HTML ([architecture.md](../architecture.md#rendering-gotcha)): no hooks or handlers. Links
  are plain `<a href>`; internal ones as `/clanek/<slug>/`, external ones may get `target="_blank"`.
- Gallery at the end: `<Gallery title={"Fotky"} srcs={[...]}/>`. Video: `<Video src=… title=…/>`.
- Never put `<ul>`, `<table>`, `<h2>`, `<Video>` or `<Gallery>` inside a `<p>` (browsers split the paragraph and add
  empty gaps); a nested `<ul>` goes inside its parent `<li>`.
- Don't invent facts (times, names, results). If the input lacks them, ask or leave them out.

## Invitation → report after the event

Rewrite the invitation instead of adding a second article: keep the file and the **slug** (links in the
calendar and on social media keep working), change `getPublishDate()` to the event date, rewrite title if it
said "Pozvánka", preheader and content into a report, add the gallery and use `thumb.webp` as `getImage()`.
Example: commit `f635ed7` (`Article20260417.tsx`, Pouť a sjezd rodáků 2026).
