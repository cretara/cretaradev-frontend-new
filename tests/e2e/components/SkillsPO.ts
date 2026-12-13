import { expect, Page } from "@playwright/test";

export class SkillsPO {
  constructor(private readonly page: Page) {}

  async expectCategoryVisible(categoryTestId: string) {
    await expect(this.page.getByTestId(categoryTestId)).toBeVisible();
  }

  async expectSkill(skillTestId: string, parts: string[]) {
    const skill = this.page.getByTestId(skillTestId);
    await Promise.all(parts.map((part) => expect(skill).toContainText(part)));
  }
}
