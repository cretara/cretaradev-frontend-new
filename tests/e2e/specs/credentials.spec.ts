import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Credentials section", () => {
  test("credentials cards render and outbound links are safe", async ({ page }) => {
    const home = new HomePagePO(page);

    await home.gotoHome();
    await home.scrollToSection("credentials");

    await home.credentials.expectCredentialsSectionVisible();
    await home.credentials.expectAtLeastOneCard();
    await home.credentials.expectAllExternalLinksSafe();
  });

  test("each credential link says which credential it opens", async ({ page }) => {
    await new HomePagePO(page).gotoHome();

    const links = page.locator("#credentials").getByRole("link", { name: /^View credential/ });
    await expect(links.first()).toBeVisible();
    const names = await links.evaluateAll((items) => items.map((item) => item.getAttribute("aria-label")));

    expect(names.every((name) => /^View credential: .+/.test(name ?? ""))).toBe(true);
    expect(new Set(names).size).toBe(names.length);
  });
});
