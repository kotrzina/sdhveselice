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
- `corepack yarn lint` — ESLint, must be clean.
- `corepack yarn build` — must pass; prints the generated routes. Type errors fail it.
- `corepack yarn dev` — dev server on :3000 (pick another port with `npx next dev -p <port>` if taken).
- Cypress (`corepack yarn test`) needs a running server on :3000 (`corepack yarn start:ci` in the background)
  and a browser; normally leave it to CI.

### Quirks

- `next build` / `next dev` rewrite `next-env.d.ts` (adds an import of `.next/types/…`). Don't commit that:
  `git checkout next-env.d.ts`.
- `next dev` writes `AGENTS.md` into the repo root. It is in `.gitignore`.
- Next 16.4.2 has a known security advisory and nags about it: a run of `next build`/`next dev` can end with
  `SecurityFatalError` (build output complete, exit code non-zero) or stop at an upgrade message. Run the
  command again and it continues. CI is not affected. Upgrading Next is a separate task, not part of
  content work.
- zsh: unquoted variables don't word-split; use arrays or list files literally.

## CI and deploy

- GitHub Actions `.github/workflows/cypress.yml` runs Cypress on every push and PR (Chrome, `yarn start:ci`),
  so a PR shows `cypress-run` twice. Check with `gh pr checks <n> -R kotrzina/sdhveselice`.
- Cloudflare Pages builds and deploys `main` automatically after merge; there is nothing to deploy by hand.
- Every PR also gets a Cloudflare Pages preview (check `Cloudflare Pages`); the bot comments the preview URLs
  (`https://<hash>.sdhveselice.pages.dev` and a branch URL). Use it to look at the result in a browser.
