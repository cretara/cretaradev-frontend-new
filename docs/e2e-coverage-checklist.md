# E2E Coverage Checklist

Scenario-based checklist for the current routes (`/`, `/about`). Each item below maps to an assertion in `tests/e2e/specs/`; there is no automated coverage measurement.

Projects: `chromium-desktop`, `chromium-mobile`, `firefox-desktop`, `webkit-desktop`. Viewport-specific tests skip themselves with `test.skip(isMobile, ...)`.

## Route /

- [x] Smoke render with header, footer, hero, all primary sections, and footer social links (`href`, `target`, `rel`).
- [x] Desktop anchor navigation for all eight menu entries (asserts URL hash and section in viewport).
- [x] Experience section: every entry renders its year, title, company, description and technologies, checked against `components/Experience/Experience.constants.ts`.
- [x] Mobile anchor navigation for all eight sections (asserts URL hash and section in viewport).
- [x] Mobile menu closes after a link click and on Escape (focus returns to the toggle).
- [x] Every menu entry (groups and sub-items) points at exactly one existing section id.
- [x] Theme toggle switches `html` between `light` and `dark` classes, and back (OS scheme pinned to light).
- [x] Theme choice persists across reload (storageKey `cretaradev-theme`).
- [x] Skills: every category and every skill with its level and years, checked against `skill-categories.ts`.
- [x] Projects, Education, Contact: content checked against each `{Component}.constants.ts`; external links have `target=_blank` + `rel=noopener`.
- [x] Credentials: section visible, >= 1 card, every external link has `target=_blank` + `rel=noopener`.
- [x] Accessibility: axe scan (tags `wcag2a`, `wcag2aa`, `wcag21aa`) with zero violations in light and dark themes (menu closed), scanned with `reducedMotion: "reduce"` so infinite decorative animations can't flake the contrast checks.
- [x] Unknown route returns 404.
- [x] Theme toggle and scroll-to-top are operable with the keyboard (focus + Enter).
- [x] Scroll-to-top appears after scrolling and returns to the top when activated.
- [x] Console/pageerror trap fails any spec on uncaught page errors or `console.error`, except allowlisted resource failures (`images.credly.com`, `/_vercel/insights/` on the app origin).

## Route /about

- [x] Route loads; `#about` and the h1 are visible.
- [x] axe scan (same tags) with zero violations.

## Known gaps

- axe: the open mobile menu is not scanned.
- `<title>`/meta are not tested.

## Out of scope

- Whether external project links still respond.

## Skills globe (`skills-globe.spec.ts`)

- [x] Loads only when on screen; placeholder keeps its size
- [x] A label per skill, hidden from assistive technology
- [x] Category buttons bring their skills to the front (mouse and keyboard)
- [x] Pause/resume; still when off screen or with reduced motion
- [x] Survives theme change and missing WebGL
- [x] Globe and controls fit a 320px screen
- [x] No WCAG A/AA violations in either theme (reduced motion)
- [x] Section heading; no layout reads while turning; no drawing while paused, redraw after resize
