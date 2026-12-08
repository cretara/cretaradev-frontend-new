# E2E Coverage Checklist

Scenario-based checklist for the current routes (`/`, `/about`). Each item below maps to an assertion in `tests/e2e/specs/`; there is no automated coverage measurement.

Projects: `chromium-desktop`, `chromium-mobile`, `edge-desktop`, `firefox-desktop`, `webkit-desktop`. Viewport-specific tests skip themselves with `test.skip(isMobile, ...)`.

## Route /

- [x] Smoke render with header, footer, hero, and all primary sections.
- [x] Desktop anchor navigation for Home, About, Skills, Experience, Credentials (asserts URL hash and section in viewport).
- [x] Mobile anchor navigation for Skills and Credentials (asserts URL hash and section in viewport).
- [x] Theme toggle switches `html` between `light` and `dark` classes, and back (OS scheme pinned to light).
- [x] Theme choice persists across reload (storageKey `cretaradev-theme`).
- [x] Skills: `programming-languages-frameworks` category visible; the Java progress bar starts animating (value > 0).
- [x] Credentials: section visible, >= 1 card, every external link has `target=_blank` + `rel=noopener`.
- [x] Accessibility: axe scan (tags `wcag2a`, `wcag2aa`, `wcag21aa`) with zero violations, default light theme, menu closed.
- [x] Theme toggle and scroll-to-top are operable with the keyboard (focus + Enter).
- [x] Scroll-to-top appears after scrolling and returns to the top when activated.
- [x] Console/pageerror trap fails any spec on uncaught page errors or `console.error`, except allowlisted resource failures (`images.credly.com`, `/_vercel/insights/` on the app origin).

## Route /about

- [x] Route loads; `#about` and the h1 are visible.
- [x] axe scan (same tags) with zero violations.

## Known gaps

- Experience section: visibility only, no content assertions.
- Mobile navigation: only Skills and Credentials, no menu-close behaviour.
- Skills: one skill and one category; final animated value is not checked.
- axe: dark theme and the open mobile menu are not scanned.
- Footer social links: visibility only (no `href`/`rel` checks).
- Unknown routes (404) and `<title>`/meta are not tested.

## Out of scope

- `Contact` and `Portfolio` components (not mounted by `Body`).
