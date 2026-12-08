import { skillCategories } from "@/app/constants/skill-categories";
import { toTestId } from "@/lib/testId";
import { test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Skills section", () => {
  test("skills categories render and animation reaches the data level", async ({ page }) => {
    const home = new HomePagePO(page);
    const category = skillCategories[0];
    const skill = category.skills[0];

    await home.gotoHome();
    await home.scrollToSection("skills");

    await home.skills.expectCategoryVisible(`skill-category-${toTestId(category.title)}`);
    await home.skills.expectProgressAnimatedTo(
      `skill-progress-${toTestId(skill.name)}`,
      skill.level,
    );
  });
});
