# stevenscatina-com - STATUS

> Start here. Older notes are history; standing decisions and rules still apply until superseded. Timeline: HISTORY.md.

## What this is
Steven's personal founder page, a static single-page site (`index.html` + `assets/`). Run
`node scripts/build.mjs` to copy the page and its two images into the public `dist/` folder.
Run `node --test` to check the published files and page links.

## Current state
- 2026-08-19: Last commit, "Launch on scatina.com" [M: git log, 2026-09-16].
- 2026-08-12: Page created and the hero portrait/card-heading alignment fixed, same day
  [M: git log, 2026-09-16].
- 2026-09-16: Checked-out tree on Neo is on `main`, 0 uncommitted files [M: git status, 2026-09-16].
- 2026-09-16: Vercel project `stevenscatina-com` has a READY production deployment, but its only
  listed domains are `stevenscatina-com.vercel.app` and `stevenscatina-com-510tech.vercel.app`,
  no custom domain, despite the commit message naming scatina.com
  [M: plans/staleness-0915/findings/codex-neo/receipts/vercel-projects-current.json, 2026-09-16].
- No README.md, CLAUDE.md, AGENTS.md, docs/, or plans/ exist in this repo
  [M: repo listing, 2026-09-16].

## Where things are
- Live URL: not confirmed. Vercel receipt lists only `*.vercel.app` domains, no custom domain
  verified live (see above).
- Branch: `main`.
- Key paths: `index.html` (the whole page), `assets/` (images/styles).

## What is next
- Confirm whether stevenscatina.com or scatina.com actually resolves to this Vercel project, or
  whether the domain was never attached. Steven's call.
- No open task queue exists in this repo to carry forward.

## Do not
None recorded. No CLAUDE.md, AGENTS.md, or README.md exists in this repo to source a rule from.

## Last verified
2026-09-16 by Neo/claude-neo (staleness-0915). Approved by Steven 2026-09-16.
