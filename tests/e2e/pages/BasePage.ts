import { expect, Page } from "@playwright/test";

export class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path = "/") {
    await this.page.goto(path);
  }

  async waitForAppReady() {
    await expect(this.page.locator("header")).toBeVisible();
    // ThemeToggler renders a skeleton until mounted, so the real button is a
    // deterministic hydration signal (attached regardless of viewport/CSS).
    await expect(this.page.getByTestId("theme-toggle")).toBeAttached();
  }

  async expectSectionVisible(sectionId: string) {
    await expect(this.page.locator(`#${sectionId}`)).toBeVisible();
  }

  async scrollToSection(sectionId: string) {
    await this.page.locator(`#${sectionId}`).scrollIntoViewIfNeeded();
  }
}
