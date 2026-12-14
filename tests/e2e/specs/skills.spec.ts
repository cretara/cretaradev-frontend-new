import { skillCategories } from "@/app/constants/skill-categories";
import { toTestId } from "@/lib/testId";
import { test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Skills section", () => {
  test("renders every category and skill with its level and years", async ({ page }) => {
    const home = new HomePagePO(page);

    await home.gotoHome();
    await home.scrollToSection("skills");

    await Promise.all(
      skillCategories.flatMap((category) => [
        home.skills.expectCategoryVisible(`skill-category-${toTestId(category.title)}`),
        ...category.skills.map((skill) =>
          home.skills.expectSkill(`skill-item-${toTestId(skill.name)}`, [
            skill.name,
            `${skill.level} · ${skill.years}${skill.orMore ? "+" : ""} y`,
            `${skill.level} level, ${skill.years}${skill.orMore ? " or more" : ""} years`,
          ]),
        ),
      ]),
    );
  });
});
