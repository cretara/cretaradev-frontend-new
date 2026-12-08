import { expect, type Page, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

// Pin the OS scheme so the initial (system) theme is deterministic everywhere.
test.use({ colorScheme: "light" });

async function htmlHasClass(page: Page, name: string): Promise<boolean> {
  const classes = (await page.locator("html").getAttribute("class")) ?? "";
  return classes.split(/\s+/).includes(name);
}

test.describe("Theme toggle", () => {
  test("switches between light and dark", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();

    await expect.poll(() => htmlHasClass(page, "light")).toBe(true);

    await home.header.toggleTheme();
    await expect.poll(() => htmlHasClass(page, "dark")).toBe(true);
    expect(await htmlHasClass(page, "light")).toBe(false);

    await home.header.toggleTheme();
    await expect.poll(() => htmlHasClass(page, "light")).toBe(true);
    expect(await htmlHasClass(page, "dark")).toBe(false);
  });

  test("persists chosen theme across reload", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.header.toggleTheme();

    // next-themes writes the choice to storageKey "cretaradev-theme"
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem("cretaradev-theme")))
      .toBe("dark");

    await page.reload();
    await home.waitForAppReady();

    await expect.poll(() => htmlHasClass(page, "dark")).toBe(true);
    expect(await htmlHasClass(page, "light")).toBe(false);
  });
});
