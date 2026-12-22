import { contactLinks } from "@/components/Contact/Contact.constants";
import { degree, learningTopics } from "@/components/Education/Education.constants";
import { projects } from "@/components/Projects/Projects.constants";
import { toTestId } from "@/lib/testId";
import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Projects, Education and Contact sections", () => {
  test.beforeEach(async ({ page }) => {
    await new HomePagePO(page).gotoHome();
  });

  test("renders every project, with safe links where one exists", async ({ page }) => {
    await Promise.all(
      projects.map(async (project) => {
        const id = toTestId(project.title);
        await expect(page.getByTestId(`project-card-${id}`)).toContainText(project.description);

        const link = page.getByTestId(`project-link-${id}`);
        if (!project.link) {
          await expect(link).toHaveCount(0);
          return;
        }
        await Promise.all([
          expect(link).toHaveAttribute("href", /^https:\/\//),
          expect(link).toHaveAttribute("target", "_blank"),
          expect(link).toHaveAttribute("rel", /noopener/),
        ]);
      }),
    );
  });

  test("renders the degree and every course", async ({ page }) => {
    await expect(page.getByTestId("education-degree")).toContainText(degree.title);

    await Promise.all(
      learningTopics.flatMap((topic) => {
        const card = page.getByTestId(`learning-${toTestId(topic.title)}`);
        return topic.courses.map((course) => expect(card).toContainText(course.name));
      }),
    );
  });

  test("renders safe contact links", async ({ page }) => {
    await Promise.all(
      contactLinks.map(async (contact) => {
        const link = page.getByTestId(`contact-link-${toTestId(contact.name)}`);
        await Promise.all([
          expect(link).toHaveAttribute("href", contact.href),
          expect(link).toHaveAttribute("target", "_blank"),
          expect(link).toHaveAttribute("rel", /noopener/),
        ]);
      }),
    );
  });
});
