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

  test("shows the logo of the active theme", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();

    await expect(home.header.logo).toHaveAttribute("src", /logo-light\.png/);
    await expect(home.header.logo).toHaveJSProperty("complete", true);
    await expect(home.header.logo).not.toHaveJSProperty("naturalWidth", 0);

    await home.header.toggleTheme();

    await expect(home.header.logo).toHaveAttribute("src", /logo-dark\.png/);
    await expect(home.header.logo).toHaveJSProperty("complete", true);
    await expect(home.header.logo).not.toHaveJSProperty("naturalWidth", 0);
  });

  // 320px is the narrowest supported phone, 1024px the narrowest desktop pill
  for (const width of [320, 1024]) {
    test(`header controls fit beside the logo at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      const home = new HomePagePO(page);
      await home.gotoHome();

      await expect(home.header.logo).toBeInViewport({ ratio: 1 });
      await expect(home.header.themeToggle).toBeInViewport({ ratio: 1 });
      const lastControl = width < 1024 ? home.header.navbarToggle : page.getByRole("link", { name: "Get in touch" }).first();
      await expect(lastControl).toBeInViewport({ ratio: 1 });
    });
  }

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
