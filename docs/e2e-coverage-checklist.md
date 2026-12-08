# E2E Coverage Checklist

Scenario-based checklist for the current routes (`/`, `/about`). Each item below maps to an assertion in `tests/e2e/specs/`; there is no automated coverage measurement.

Projects: `chromium-desktop`, `chromium-mobile`, `firefox-desktop`, `webkit-desktop`. Viewport-specific tests skip themselves with `test.skip(isMobile, ...)`.

## Route /

- [x] Smoke render with header, footer, hero, all primary sections, and footer social links (`href`, `target`, `rel`).
- [x] Desktop anchor navigation for Home, About, Skills, Experience, Credentials (asserts URL hash and section in viewport).
- [x] Experience section: every entry renders its year, title, company, description and technologies, checked against `components/Experience/data.ts`.
- [x] Mobile anchor navigation for all five sections (asserts URL hash and section in viewport).
- [x] Mobile menu closes after a link click and on Escape (focus returns to the toggle).
- [x] Theme toggle switches `html` between `light` and `dark` classes, and back (OS scheme pinned to light).
- [x] Theme choice persists across reload (storageKey `cretaradev-theme`).
- [x] Skills: `programming-languages-frameworks` category visible; the first skill's progress bar reaches its data level.
- [x] Credentials: section visible, >= 1 card, every external link has `target=_blank` + `rel=noopener`.
- [x] Accessibility: axe scan (tags `wcag2a`, `wcag2aa`, `wcag21aa`) with zero violations in light and dark themes (menu closed).
- [x] Unknown route returns 404.
- [x] Theme toggle and scroll-to-top are operable with the keyboard (focus + Enter).
- [x] Scroll-to-top appears after scrolling and returns to the top when activated.
- [x] Console/pageerror trap fails any spec on uncaught page errors or `console.error`, except allowlisted resource failures (`images.credly.com`, `/_vercel/insights/` on the app origin).

## Route /about

- [x] Route loads; `#about` and the h1 are visible.
- [x] axe scan (same tags) with zero violations.

## Known gaps

- Skills: one skill in one category is checked.
- axe: the open mobile menu is not scanned.
- `<title>`/meta are not tested.

## Out of scope

- `Contact` and `Portfolio` components (not mounted by `Body`).
