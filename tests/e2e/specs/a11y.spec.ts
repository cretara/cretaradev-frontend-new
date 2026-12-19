import {expect, test} from "../fixtures/test";
import {HomePagePO} from "../pages/HomePagePO";
import {AboutPagePO} from "../pages/AboutPagePO";
import {scan} from "@/tests/e2e/fixtures/a11y";

test.describe("Accessibility", () => {
    // Scans must not race the infinite decorative animations (ping, trace-draw)
    test.use({reducedMotion: "reduce"});

    test("homepage has no WCAG A/AA violations", async ({page}) => {
        const home = new HomePagePO(page);
        await home.gotoHome();
        await home.header.waitThemeToggleReady(); // wait placeholder -> button swap

        const results = await scan(page);
        expect(results.violations).toEqual([]);
    });

    test("homepage has no WCAG A/AA violations in dark theme", async ({page}) => {
        const home = new HomePagePO(page);
        await home.gotoHome();
        await home.header.toggleTheme();
        await expect(page.locator("html")).toHaveClass(/\bdark\b/);
        // Colors transition briefly after the toggle; scanning mid-transition yields false
        // contrast failures. Only CSS transitions are awaited: the page also runs an infinite
        // "now" ping and a scroll-linked spine, whose `finished` never settles.
        // (a canceled/replaced transition rejects `finished`, which also means it is done)
        await page.evaluate(() =>
            Promise.all(
                document
                    .getAnimations()
                    .filter((animation) => animation instanceof CSSTransition)
                    .map((cssTransition) => cssTransition.finished.catch(() => undefined)),
            ),
        );

        const results = await scan(page);
        expect(results.violations).toEqual([]);
    });

    test("about route has no WCAG A/AA violations", async ({page}) => {
        const about = new AboutPagePO(page);
        await about.gotoAbout();
        await about.expectAboutContentVisible();

        const results = await scan(page);
        expect(results.violations).toEqual([]);
    });

    test("header, footer and h1 are present", async ({page}) => {
        const home = new HomePagePO(page);
        await home.gotoHome();

        await expect(page.locator("header")).toBeVisible();
        await expect(page.locator("footer")).toBeVisible();
        await expect(page.getByRole("heading", {level: 1})).toBeVisible();
    });

    test("theme toggle is operable with the keyboard", async ({page}) => {
        const home = new HomePagePO(page);
        await home.gotoHome();

        const html = page.locator("html");
        const before = (await html.getAttribute("class")) ?? "";

        await home.header.themeToggle.focus();
        await expect(home.header.themeToggle).toBeFocused();
        await page.keyboard.press("Enter");

        await expect.poll(async () => (await html.getAttribute("class")) ?? "").not.toBe(before);
    });

    test("scroll-to-top is keyboard operable", async ({page}) => {
        const home = new HomePagePO(page);
        await home.gotoHome();
        await home.expectScrollToTopVisibleAfterScroll();

        const button = page.getByTestId("scroll-to-top");
        await button.focus();
        await expect(button).toBeFocused();
        await page.keyboard.press("Enter");

        await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
    });
});
