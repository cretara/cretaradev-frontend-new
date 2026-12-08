import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

const sectionIds = ["home", "about", "skills", "experience", "credentials"] as const;

test.describe("Navigation", () => {
  // Desktop-only: the nav links are hidden (lg:flex) on the mobile project.
  test("desktop anchor navigation reaches all sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop nav links are hidden on mobile viewports");
    const home = new HomePagePO(page);

    await home.gotoHome();

    for (const section of sectionIds) {
      await home.header.navigateDesktopTo(section);
      // Hash is set synchronously on anchor click — assert it first (deterministic)
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${section}`);
      await expect(page.locator(`#${section}`)).toBeInViewport();
    }
  });

  // Mobile-only: the hamburger menu is only rendered on mobile viewports.
  test("mobile anchor navigation works", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile menu is only available on mobile viewports");
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.navigateMobileTo("skills");
    await expect.poll(() => new URL(page.url()).hash).toBe("#skills");
    await expect(page.locator("#skills")).toBeInViewport();

    await home.header.navigateMobileTo("credentials");
    await expect.poll(() => new URL(page.url()).hash).toBe("#credentials");
    await expect(page.locator("#credentials")).toBeInViewport();
  });
});
