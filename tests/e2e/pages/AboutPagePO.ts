import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AboutPagePO extends BasePage {
  async gotoAbout() {
    await this.goto("/about");
    await this.waitForAppReady();
  }

  async expectAboutContentVisible() {
    await expect(this.page.locator("#about")).toBeVisible();
    await expect(this.page.getByRole("heading", { level: 1 })).not.toBeEmpty();
  }
}
