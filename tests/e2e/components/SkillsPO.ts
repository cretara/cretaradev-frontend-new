import { expect, Page } from "@playwright/test";
import { SkillsGlobePO } from "./SkillsGlobePO";

export class SkillsPO {
  readonly globe: SkillsGlobePO;

  constructor(private readonly page: Page) {
    this.globe = new SkillsGlobePO(page);
  }

  async expectCategoryVisible(categoryTestId: string) {
    await expect(this.page.getByTestId(categoryTestId)).toBeVisible();
  }

  async expectSkill(skillTestId: string, parts: string[]) {
    const skill = this.page.getByTestId(skillTestId);
    await Promise.all(parts.map((part) => expect(skill).toContainText(part)));
  }
}
