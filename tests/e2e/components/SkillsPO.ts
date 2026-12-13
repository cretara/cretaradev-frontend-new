import { expect, Page } from "@playwright/test";

export class SkillsPO {
  constructor(private readonly page: Page) {}

  async expectCategoryVisible(categoryTestId: string) {
    await expect(this.page.getByTestId(categoryTestId)).toBeVisible();
  }

  async expectSkill(skillTestId: string, parts: string[]) {
    const skill = this.page.getByTestId(skillTestId);
    for (const part of parts) {
      await expect(skill).toContainText(part);
    }
  }
}
