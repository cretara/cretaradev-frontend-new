import { expect, Locator, Page } from "@playwright/test";

export type NavSection =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "credentials"
  | "education"
  | "contact";

/** Desktop pill links: the logo (home) and the five nav groups */
export type NavGroup = "home" | "profile" | "work" | "expertise" | "learning" | "contact";

export class HeaderPO {
  readonly navbarToggle: Locator;
  readonly mobileMenu: Locator;
  readonly themeToggle: Locator;
  /** The home link's logo; the variant of the other theme is hidden, so it has no role */
  readonly logo: Locator;

  constructor(private readonly page: Page) {
    this.navbarToggle = page.getByTestId("navbar-toggle");
    this.mobileMenu = page.getByTestId("navbar-menu");
    this.themeToggle = page.getByTestId("theme-toggle");
    this.logo = page.getByTestId("nav-link-home").getByRole("img", { name: "cretara.dev" });
  }

  async navigateDesktopTo(group: NavGroup) {
    await this.page.getByTestId(`nav-link-${group}`).click();
  }

  async openMobileMenu() {
    await this.navbarToggle.click();
    await expect(this.navbarToggle).toHaveAttribute("aria-expanded", "true");
    await expect(this.mobileMenu).toBeVisible();
  }

  async navigateMobileTo(section: NavSection) {
    await this.openMobileMenu();
    await this.page.getByTestId(`mobile-nav-link-${section}`).click();
  }

  async expectMobileMenuClosed() {
    await expect(this.navbarToggle).toHaveAttribute("aria-expanded", "false");
    await expect(this.mobileMenu).toBeHidden();
  }

  async waitThemeToggleReady() {
    await expect(this.themeToggle).toBeVisible();
  }

  async toggleTheme() {
    await this.waitThemeToggleReady();
    await this.themeToggle.click();
  }
}
