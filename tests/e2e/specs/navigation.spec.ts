import { expect, test } from "../fixtures/test";
import { menuData } from "@/components/Header/Header.constants";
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

// The desktop pill shows the logo and five groups; each lands on the group's
// first section (the mobile sheet lists every section, so it covers the rest).
const desktopLinks = [
  { group: "home", section: "home" },
  { group: "profile", section: "about" },
  { group: "work", section: "experience" },
  { group: "expertise", section: "skills" },
  { group: "learning", section: "credentials" },
  { group: "contact", section: "contact" },
] as const;

// Layout is chosen by the viewport, not the Playwright project, so every test
// runs on every project (the header switches to the hamburger below lg = 1024px).
const DESKTOP_VIEWPORT = { width: 1440, height: 900 };
const MOBILE_VIEWPORT = { width: 390, height: 844 };

test.describe("Navigation", () => {
  test("every menu entry points at a section that exists", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const ids = menuData.flatMap((group) => [group, ...(group.submenu ?? [])]).map((item) => item.path?.split("#")[1] ?? "");
    const present = await Promise.all(ids.map((id) => page.locator(`#${id}`).count()));
    expect(present.every((count) => count === 1)).toBe(true);
  });

  test("jumping back to the top moves the nav marker back to the first group", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await new HomePagePO(page).gotoHome();
    const nav = page.locator("header");
    const current = nav.locator('[aria-current="true"]').first();

    await page.evaluate(() => document.getElementById("contact")?.scrollIntoView({ behavior: "instant" }));
    await expect(current).toHaveText("Contact");

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(current).toHaveText("Profile");
  });

  test("unknown route returns 404", async ({ request }) => {
    // Direct request: a browser navigation would log the 404 as a console error
    const response = await request.get("/this-route-does-not-exist");
    expect(response.status()).toBe(404);
  });

  for (const { group, section } of desktopLinks) {
    test(`desktop nav link "${group}" reaches #${section}`, async ({ page }) => {
      await page.setViewportSize(DESKTOP_VIEWPORT);
      const home = new HomePagePO(page);
      await home.gotoHome();

      await home.header.navigateDesktopTo(group);
      // Hash is set synchronously on anchor click — assert it first (deterministic)
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${section}`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
    });
  }

  for (const section of sectionIds) {
    test(`mobile nav link reaches #${section} and closes the menu`, async ({ page }) => {
      await page.setViewportSize(MOBILE_VIEWPORT);
      const home = new HomePagePO(page);
      await home.gotoHome();

      await home.header.navigateMobileTo(section);
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${section}`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
      // Choosing a link closes the menu
      await home.header.expectMobileMenuClosed();
    });
  }

  test("mobile menu closes on Escape and refocuses the toggle", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.openMobileMenu();
    await page.keyboard.press("Escape");

    await home.header.expectMobileMenuClosed();
    await expect(home.header.navbarToggle).toBeFocused();
  });

  test("widening past lg with the menu open releases the page", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();
    await home.header.openMobileMenu();

    await page.setViewportSize({ width: 1280, height: 800 });

    await expect(home.header.navbarToggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("main")).not.toHaveAttribute("inert");
    await expect(page.locator("footer")).not.toHaveAttribute("inert");
    await expect(page.locator("html")).not.toHaveCSS("overflow", "hidden");
  });

  test("following a menu link closes the menu and refocuses the toggle", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.navigateMobileTo("about");

    await home.header.expectMobileMenuClosed();
    await expect(home.header.navbarToggle).toBeFocused();
  });

  test("closing the menu keeps inert on elements that already had it", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();
    await page.locator("footer").evaluate((footer) => footer.setAttribute("inert", ""));

    await home.header.openMobileMenu();
    await page.keyboard.press("Escape");
    await home.header.expectMobileMenuClosed();

    await expect(page.locator("footer")).toHaveAttribute("inert", "");
    await expect(page.locator("main")).not.toHaveAttribute("inert");
  });

  test("the open mobile menu is a modal dialog with focus inside it", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.openMobileMenu();

    await expect(page.getByRole("dialog", { name: "Menu" })).toHaveAttribute("aria-modal", "true");
    await expect(page.getByTestId("mobile-nav-link-home")).toBeFocused();
  });

  test("content mounted while the menu is open is locked too", async ({ page }) => {
    await page.setViewportSize(MOBILE_VIEWPORT);
    const home = new HomePagePO(page);
    await home.gotoHome();
    await home.header.openMobileMenu();

    await page.evaluate(() => {
      const late = document.createElement("main");
      late.id = "late-content";
      document.body.append(late);
    });
    const late = page.locator("#late-content");
    await expect(late).toHaveAttribute("inert", "");

    await page.keyboard.press("Escape");
    await expect(late).not.toHaveAttribute("inert");
  });
});
