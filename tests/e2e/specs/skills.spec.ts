import { skillCategories } from "@/app/constants/skill-categories";
import { toTestId } from "@/lib/testId";
import { test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Skills section", () => {
  test("renders every category and skill with its level and years", async ({ page }) => {
    const home = new HomePagePO(page);

    await home.gotoHome();
    await home.scrollToSection("skills");

    for (const category of skillCategories) {
      await home.skills.expectCategoryVisible(`skill-category-${toTestId(category.title)}`);
      for (const skill of category.skills) {
        await home.skills.expectSkill(`skill-item-${toTestId(skill.name)}`, [
          skill.name,
          `${skill.level} · ${skill.years} y`,
        ]);
      }
    }
  });
});
