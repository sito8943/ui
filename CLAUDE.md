# @sito/ui

Published React UI primitives library (headless, reusable interaction primitives for Sito apps).

@AGENTS.md

Mandatory: read `ARCHITECTURE_RULES.md` (465 lines, on demand) before any code change; it defines the public surface and layering.

## Stack

- React 19 (peer dep), TypeScript 7, Vite 8 (lib build), Vitest 5 + Testing Library, Storybook 10, oxlint, Prettier, pnpm 10 (Node ^20.19 / 22.13 / >=24, `.nvmrc`).

## Commands

- Install: `pnpm install`
- Build: `pnpm build 2>&1 | tail -40` (tsc + vite build); check output: `pnpm dist:check`
- Typecheck: `pnpm typecheck`
- Lint: `pnpm lint` (fix: `pnpm lint:fix`); format: `pnpm format`
- Tests (all): `pnpm test:run --reporter=dot`
- Single test: `pnpm vitest run --reporter=dot tests/components/<path>`
- Storybook: `pnpm storybook` (port 6006)

## Structure

- `src/components/{atoms,molecules,organisms}` - atomic-design components; `src/hooks`, `src/utils`, `src/styles`.
- `src/main.ts` - library entry (the public exports); `src/components/index.ts` re-exports.
- `tests/` - Vitest tests mirroring `src/`, setup in `tests/setup.ts`.
- `stories/{atoms,molecules,organisms}` - Storybook stories.
- `scripts/` - `check-dist.mjs`; `changelog.md` - release notes (lowercase name).

## Conventions

- Package exports: `.` (`dist/ui.js|cjs|d.ts`), `./styles.css`, `./theme.css`. Only low-level primitives + types are public; React/React DOM stay peer deps.
- `dist/` is untracked build output. Consumers install from npm; no `link:` deps.
- Release: start from up-to-date `main` (`git fetch origin; git checkout main; git pull --ff-only origin main`); never from a feature/release branch or stale `main`.
  - Branch named after the version (e.g. `0.10.2`); PR only bumps `version` in `package.json` (edit by hand, `npm pkg set` re-sorts keys) and renames `## Unreleased` to `## x.y.z - YYYY-MM-DD` in `changelog.md`.
  - Merge PR with `--merge --delete-branch` (never squash). Maintainer runs `npm publish --access public` after pulling `main` again.
- Semantic commits; `chore(release): X` last.
- After finishing: `git checkout main`, `git fetch -p`, `git pull --ff-only`, build, delete `node_modules`/junk (do not delete versioned files).

## Don't read

- `node_modules/`, `dist/`, `coverage/`, `storybook-static/`, `pnpm-lock.yaml`.
