import { expect, Page } from "@playwright/test";
import { experiences } from "@/components/Experience/Experience.constants";

// Expected content comes from the same data module the component renders,
// so editing the experience entries does not require editing these tests.
export class ExperiencePO {
  constructor(private readonly page: Page) {}

  private items() {
    return this.page.locator("#experience").getByTestId("experience-item");
  }

  async expectEntriesMatchData() {
    await expect(this.items()).toHaveCount(experiences.length);

    await Promise.all(experiences.map(async (entry, index) => {
      const item = this.items().nth(index);

      await Promise.all([
        expect(item.getByTestId("experience-year")).toHaveText(entry.year),
        expect(item.getByTestId("experience-title")).toHaveText(entry.title),
        expect(item.getByTestId("experience-company")).toHaveText(entry.company),
        expect(item.getByTestId("experience-description")).toHaveText(entry.description),
      ]);

      const technologies = item.getByTestId("experience-tech");
      await expect(technologies).toHaveCount(entry.technologies.length);
      if (entry.technologies.length > 0) {
        await expect(technologies).toHaveText(entry.technologies);
      }
    }));
  }
}
