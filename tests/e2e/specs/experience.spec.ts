import { test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Experience section", () => {
  test("renders every entry with its year, title, company, description and technologies", async ({ page }) => {
    const home = new HomePagePO(page);

    await home.gotoHome();
    await home.scrollToSection("experience");

    await home.experience.expectEntriesMatchData();
  });
});
