import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

const sectionIds = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "credentials",
  "education",
  "contact",
] as const;

// Layout is chosen by the viewport, not the Playwright project, so every test
// runs on every project (the header switches to the hamburger below lg = 1024px).
const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };

test.describe("Navigation", () => {
  test("unknown route returns 404", async ({ request }) => {
    // Direct request: a browser navigation would log the 404 as a console error
    const response = await request.get("/this-route-does-not-exist");
    expect(response.status()).toBe(404);
  });

  test("desktop anchor navigation reaches all sections", async ({ page }) => {
    await page.setViewportSize(DESKTOP_VIEWPORT);
    const home = new HomePagePO(page);

    await home.gotoHome();

    for (const section of sectionIds) {
      await home.header.navigateDesktopTo(section);
      // Hash is set synchronously on anchor click — assert it first (deterministic)
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${section}`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
    }
  });

  test("mobile anchor navigation works", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();

    for (const section of sectionIds) {
      await home.header.navigateMobileTo(section);
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${section}`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
      // Choosing a link closes the menu
      await home.header.expectMobileMenuClosed();
    }
  });

  test("mobile menu closes on Escape and refocuses the toggle", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.openMobileMenu();
    await page.keyboard.press("Escape");

    await home.header.expectMobileMenuClosed();
    await expect(home.header.navbarToggle).toBeFocused();
  });
});
