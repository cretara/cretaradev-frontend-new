import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Profile photo", () => {
  test.beforeEach(async ({ page }) => {
    await new HomePagePO(page).gotoHome();
  });

  for (const [id, section] of [
    ["hero-photo", "#home"],
    ["about-photo", "#about"],
  ] as const) {
    test(`${id} loads and is rendered as a circle`, async ({ page }) => {
      const photo = page.locator(section).getByTestId(id);
      await photo.scrollIntoViewIfNeeded();
      await expect(photo).toBeVisible();
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
        .toBe(true);

      const box = await photo.boundingBox();
      expect(box?.width).toBeCloseTo(box?.height ?? 0, 0);
      const radius = await photo.evaluate((el) => getComputedStyle(el).borderTopLeftRadius);
      expect(parseFloat(radius)).toBeGreaterThanOrEqual((box?.width ?? 0) / 2);
    });
  }

  test("hero photo has alt text and the about photo is decorative", async ({ page }) => {
    await expect(page.getByTestId("hero-photo")).toHaveAttribute("alt", /Cretara/);
    await expect(page.getByTestId("about-photo")).toHaveAttribute("alt", "");
  });

  test("photos ask for a file that matches their rendered size", async ({ page }) => {
    await expect(page.getByTestId("hero-photo")).toHaveAttribute("sizes", "(max-width: 600px) 33vw, 200px");
    await expect(page.getByTestId("hero-photo")).toHaveAttribute("fetchpriority", "high");
    await expect(page.getByTestId("about-photo")).toHaveAttribute("sizes", "128px");
  });
});
