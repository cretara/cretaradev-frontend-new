import { expect, Locator, Page } from "@playwright/test";

export type NavSection = "home" | "about" | "skills" | "experience" | "credentials";

export class HeaderPO {
  readonly desktopLinkHome: Locator;
  readonly desktopLinkAbout: Locator;
  readonly desktopLinkSkills: Locator;
  readonly desktopLinkExperience: Locator;
  readonly desktopLinkCredentials: Locator;
  readonly navbarToggle: Locator;
  readonly mobileMenu: Locator;
  readonly themeToggle: Locator;

  constructor(private readonly page: Page) {
    this.desktopLinkHome = page.getByTestId("nav-link-home");
    this.desktopLinkAbout = page.getByTestId("nav-link-about");
    this.desktopLinkSkills = page.getByTestId("nav-link-skills");
    this.desktopLinkExperience = page.getByTestId("nav-link-experience");
    this.desktopLinkCredentials = page.getByTestId("nav-link-credentials");
    this.navbarToggle = page.getByTestId("navbar-toggle");
    this.mobileMenu = page.getByTestId("navbar-menu");
    this.themeToggle = page.getByTestId("theme-toggle");
  }

  async navigateDesktopTo(section: NavSection) {
    const map: Record<NavSection, Locator> = {
      home: this.desktopLinkHome,
      about: this.desktopLinkAbout,
      skills: this.desktopLinkSkills,
      experience: this.desktopLinkExperience,
      credentials: this.desktopLinkCredentials,
    };

    await map[section].click();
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
