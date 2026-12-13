import { contactLinks } from "@/components/Contact/data";
import { degree, learningTopics } from "@/components/Education/data";
import { projects } from "@/components/Projects/data";
import { toTestId } from "@/lib/testId";
import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Projects, Education and Contact sections", () => {
  test.beforeEach(async ({ page }) => {
    await new HomePagePO(page).gotoHome();
  });

  test("renders every project, with safe links where one exists", async ({ page }) => {
    for (const project of projects) {
      const id = toTestId(project.title);
      await expect(page.getByTestId(`project-card-${id}`)).toContainText(project.description);

      const link = page.getByTestId(`project-link-${id}`);
      if (!project.link) {
        await expect(link).toHaveCount(0);
        continue;
      }
      await expect(link).toHaveAttribute("href", /^https:\/\//);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });

  test("renders the degree and every course", async ({ page }) => {
    await expect(page.getByTestId("education-degree")).toContainText(degree.title);

    for (const topic of learningTopics) {
      const card = page.getByTestId(`learning-${toTestId(topic.title)}`);
      for (const course of topic.courses) {
        await expect(card).toContainText(course.name);
      }
    }
  });

  test("renders safe contact links", async ({ page }) => {
    for (const contact of contactLinks) {
      const link = page.getByTestId(`contact-link-${toTestId(contact.name)}`);
      await expect(link).toHaveAttribute("href", contact.href);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
  });
});
