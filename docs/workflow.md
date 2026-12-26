# Workflow

## Remotes and branches

- `upstream` = `kotrzina/sdhveselice` — **the real repo**. PRs are opened here, `main` deploys from here.
  We have admin access; PR branches are pushed straight to `upstream`.
- `origin` = `panbotka/sdhveselice` — an old fork, **stale, don't use it**. Local `main` may track it, so
  `git pull` on `main` does not get the merged work.

Start every task from fresh upstream:

```bash
git fetch upstream
git checkout -b <branch> upstream/main
# ... work ...
git push -u upstream <branch>
gh pr create -R kotrzina/sdhveselice --base main --head <branch>
```

Branch names: short, kebab-case, by topic (`clanek-strasidelny-les-2026`, `ci-cypress-bump`).

## Commits and PRs

- Commit messages, PR titles and PR descriptions in **English** (`Add article: …`, `CI: …`, `Update
  committee`), even though older history has Czech subjects. Site text stays Czech.
- PR description: `## What changes` (bullets, the article URL, the image dimensions and size) and
  `## Verification` (what you ran and its result; say plainly if Cypress was left to CI).
- Never merge the PR yourself; Tomáš merges.

## Tooling

- Node from `.nvmrc`, Yarn 4 (`packageManager` in `package.json`, `nodeLinker: node-modules`). `yarn` is not on
  PATH on botel — use `corepack yarn <cmd>` (or `npx next …` for one-off Next commands).
- `corepack yarn lint` — ESLint (`eslint-config-next`: core-web-vitals + typescript) over all JS/TS files; warnings
  fail it too.
- `corepack yarn check:images` — every referenced image exists and is at most 400 kB, see
  [tasks/photos.md](tasks/photos.md).
- `corepack yarn build` — must pass. Three steps: `next build` (prints the generated routes; type errors fail it),
  `scripts/sitemap.mjs` (writes `out/sitemap.xml`, prints the number of URLs) and `scripts/check-seo.mjs` (title,
  description, canonical URL and share image of every page). They are chained in the `build` script because Yarn 4 does
  not run `postbuild` hooks; plain `npx next build` skips the last two.
- `corepack yarn dev` — dev server on :3000 (pick another port with `npx next dev -p <port>` if taken).
- Cypress works locally. Serve the finished build in the background on a free port, wait until it answers, and
  run only the relevant specs; stop the server afterwards:

  ```bash
  corepack yarn build
  npx --yes serve@latest out -l 3177
  node_modules/.bin/cypress run --config baseUrl=http://localhost:3177,video=false --spec cypress/e2e/nav.cy.js
  ```

  `walkthrough.cy.js` visits every article and is slow; normally leave it to CI.

### Quirks

- `next build` / `next dev` rewrite `next-env.d.ts` (adds an import of `.next/types/…`). Don't commit that:
  `git checkout next-env.d.ts`.
- `next dev` writes `AGENTS.md` into the repo root. It is in `.gitignore`.
- zsh: unquoted variables don't word-split; use arrays or list files literally.

## CI and deploy

- GitHub Actions `.github/workflows/cypress.yml` runs on every PR commit and on pushes to `main`, so each PR
  commit gets one run. It has two parallel jobs: `lint` (`yarn lint`, `yarn check:images`) and
  `cypress-run` (all specs in Chrome against `yarn start:ci`). Check with `gh pr checks <n> -R kotrzina/sdhveselice`.
- Cloudflare Pages builds and deploys `main` automatically after merge; there is nothing to deploy by hand.
- Every PR also gets a Cloudflare Pages preview (check `Cloudflare Pages`); the bot comments the preview URLs
  (`https://<hash>.sdhveselice.pages.dev` and a branch URL). Use it to look at the result in a browser.
