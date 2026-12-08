import { expect, Page } from "@playwright/test";

export class CredentialsPO {
  constructor(private readonly page: Page) {}

  async expectCredentialsSectionVisible() {
    await expect(this.page.getByTestId("credentials-section")).toBeVisible();
  }

  async expectAtLeastOneCard() {
    const cards = this.page.getByTestId(/^credential-card-/);
    await expect(cards).not.toHaveCount(0);
    await expect(cards.first()).toBeVisible();
  }

  /**
   * Every outbound credential link must open in a new tab with rel=noopener
   * to prevent reverse-tabnabbing. Checks all links, not a sample.
   */
  async expectAllExternalLinksSafe() {
    const links = this.page.getByTestId(/^credential-link-/);
    await expect(links).not.toHaveCount(0);
    const count = await links.count();

    await Promise.all(Array.from({ length: count }, (_, i) => {
      const link = links.nth(i);
      return Promise.all([
        expect(link).toHaveAttribute("target", "_blank"),
        expect(link).toHaveAttribute("rel", /noopener/),
      ]);
    }));
  }
}
