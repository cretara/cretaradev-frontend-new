# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # start dev server (port 3000)
npm run build        # production build
npm run start        # run production server
npm run lint         # eslint .
npm run e2e          # run Playwright E2E suite
npm run e2e:headed   # Playwright headed
npm run e2e:ui       # Playwright UI mode
npm run e2e:report   # open last HTML report
```

Run a single E2E spec / test:

```bash
npx playwright test tests/e2e/specs/smoke.spec.ts
npx playwright test tests/e2e/specs/smoke.spec.ts -g "test name"
npx playwright test --project=chromium-desktop   # one project only
```

**Terminal**: Never run `npm` via PowerShell; use a native shell (cmd/bash/zsh).

## Architecture

Next.js App Router portfolio site for `cretara.dev`. React 19, TypeScript, `next-themes`, Vercel Analytics, Tailwind CSS v4.

- `app/layout.tsx` is the global shell: wraps every route with `Providers`, `Header`, `Footer`, `ScrollToTop`.
- `app/page.tsx` renders the homepage through `components/Body`, which assembles landing sections in order: hero (`components/Hero`: `CareerSignal` SVG + milestones in `CareerSignal.constants.ts`), `About`, `Experience`, `Skills` (client `SkillsExplorer` with level filter), `Projects`, `Credentials`, `Education`, `Contact`. Check `components/Body` for the authoritative order.
- Navigation is single-page anchor-based. `components/Header/Header.constants.ts` (`menuData`) defines menu entries — they must stay aligned with the section `id` values in the rendered components.
- Content is local/static:
  - `app/constants/skill-categories.ts` — structured skills data (level name + years, taken from the CV).
  - `components/{Experience,Projects,Education,Contact,Credentials}/{Component}.constants.ts` hold each section's typed content. No API layer. Reshape entries → update matching interfaces in `types/`.
- `app/about/page.tsx` is a separate route and is NOT the source of the homepage About section (homepage uses `components/About/index.tsx`).
- Vercel Analytics mounted in both `app/layout.tsx` and `app/page.tsx` — check for duplication before adding more.

## Conventions

- **A component file holds only the component** (rule: `.claude/rules/component-file-structure.md`, enforced by the `PostToolUse` hook `.claude/hooks/check-component-structure.mjs`). Constants/content go in `{Component}.constants.ts`, helpers and hooks in `{Component}.utils.ts`, types, interfaces and enums in `types/*.model.ts` (rule: `.claude/rules/types-in-model-files.md`, same hook), shared hooks in `lib/`. One component per `.tsx` file.

- Import via the `@/` alias from repo root (`tsconfig.json` maps `@/*` → `./*`). Use it instead of long relative paths.
- Server/client boundaries: interactive pieces (`Header`, `ScrollToTop`) are `"use client"` (`ThemeToggler` runs client-side because `Header` imports it); content sections stay server components.
- Dark mode is class-based and centralized: `app/providers.tsx` configures `next-themes` with `attribute="class"` and storage key `cretaradev-theme`. Components use `dark:` variants + shared CSS vars.
- `app/globals.css` is part of the design system, not just resets — defines shared color vars and utility classes (`bg-gray-light`, `bg-bg-color-dark`, `text-body-color`, `shadow-one/two/three`). Check it before replacing those classes.
- `components/Skills/index.tsx` is data-driven: grouped tags rendered from `skill-categories.ts`.
- `next.config.js` allows remote HTTPS images only from `images.credly.com` (Credly badges in the credentials section) and `cretara.dev`. Add new external image hosts to `remotePatterns`.

## E2E Testing

- Playwright (`@playwright/test`). Specs in `tests/e2e/specs/`, Page Object Model under `tests/e2e/pages/` and `tests/e2e/components/`.
- Four projects: `chromium-desktop` (Desktop Chrome), `chromium-mobile` (Pixel 7), `firefox-desktop`, `webkit-desktop`. Every test runs on every project; viewport-specific tests set their own viewport with `page.setViewportSize(...)` instead of skipping. Scope: routes `/` and `/about`.
- `playwright.config.ts` auto-starts a **production** server (`webServer`) on `127.0.0.1:3000` (locally `npm run build && npm run start`; in CI only `start`, since the workflow builds first). Override base URL with `PLAYWRIGHT_BASE_URL`.
- Coverage checklist: `docs/e2e-coverage-checklist.md`.
- CI workflow `.github/workflows/e2e-pr.yml` (on `pull_request`, `push` to `master`, `workflow_dispatch`): runs in the Playwright container (bump its tag together with `@playwright/test`), install deps → lint → build → e2e. Artifacts: `playwright-report` always, `test-results` on failure.
