# @sito/ui

Before changing code: load skill `sito-web` (releases: `sito-release`). This file only holds what is specific to this repo; it wins over the skill.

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
