# CLAUDE.md

## Project

SDH Veselice — official website of a Czech volunteer fire brigade (sdhveselice.cz). Next.js 16 static export
(`out/`) + React + React-Bootstrap, deployed by Cloudflare Pages from `main` of `kotrzina/sdhveselice`.
All site text is Czech; code, docs, commits and PRs are English. Articles are always written by an agent.

**Docs: [`docs/README.md`](docs/README.md)** — read the relevant page before a task:

- how it works: [`docs/architecture.md`](docs/architecture.md)
- git, PRs, CI, deploy, tooling quirks: [`docs/workflow.md`](docs/workflow.md)
- new article / invitation / report: [`docs/tasks/new-article.md`](docs/tasks/new-article.md)
- photos and galleries: [`docs/tasks/photos.md`](docs/tasks/photos.md)
- events calendar: [`docs/tasks/events-calendar.md`](docs/tasks/events-calendar.md)
- committee and contacts: [`docs/tasks/committee-and-contacts.md`](docs/tasks/committee-and-contacts.md)

## Commands

`yarn` is not on PATH here; use `corepack yarn …`.

- `corepack yarn dev` — dev server on :3000
- `corepack yarn build` — static export to `out/` (type-checks; must pass)
- `corepack yarn lint` — ESLint (must be clean)
- `corepack yarn check:images` — referenced images exist and are at most 400 kB (must pass)
- `corepack yarn article [YYYY-MM-DD]` — new `articles/ArticleYYYYMMDD.tsx` from the template (default today)
- `corepack yarn test` — Cypress e2e (needs `corepack yarn start:ci` running; normally left to CI)

## Rules that bite

- Work from `upstream/main` (`kotrzina/sdhveselice`), push branches to `upstream`, PR there. `origin`
  (`panbotka/sdhveselice`) is a stale fork.
- An article = one file `articles/ArticleYYYYMMDD.tsx` whose class is named exactly like the file. It is
  picked up automatically (`require.context` in `articles/ArticleList.tsx`); there is no list to edit.
- `new Date(y, m, d)` in `getPublishDate()` has a 0-based month.
- Article content is rendered to static HTML at build time: no hooks, state or event handlers inside it.
- Never change a published article's slug.
- Don't commit `next-env.d.ts` changes made by `next build`/`next dev` (`git checkout next-env.d.ts`).
- Update `docs/` in the same PR when you change how something works.
