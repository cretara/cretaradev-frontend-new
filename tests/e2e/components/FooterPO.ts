import { expect, Page } from "@playwright/test";

export class FooterPO {
  constructor(private readonly page: Page) {}

  async expectSocialLinksVisibleAndSafe() {
    await Promise.all(["github", "linkedin", "x"].map(async (name) => {
      const link = this.page.getByTestId(`social-link-${name}`);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", /^https:\/\//);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }));
  }
}
