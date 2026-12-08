import { expect, Page } from "@playwright/test";

export class SkillsPO {
  constructor(private readonly page: Page) {}

  async expectCategoryVisible(categoryTestId: string) {
    await expect(this.page.getByTestId(categoryTestId)).toBeVisible();
  }

  /**
   * The section must be scrolled into view first: the animation only starts
   * after an IntersectionObserver trigger. Asserts the bar ends at the data level.
   */
  async expectProgressAnimatedTo(skillTestId: string, level: number) {
    const progress = this.page.getByTestId(skillTestId);
    await expect(progress).toHaveAttribute("max", "100");
    await expect(progress).toHaveAttribute("value", String(level));
  }
}
