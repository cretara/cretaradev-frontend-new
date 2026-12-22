import { roles } from "@/components/Hero/RoleTypewriter.constants";
import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

test.describe("Hero role typewriter", () => {
  test("h1 exposes every role to assistive tech", async ({ page }) => {
    await new HomePagePO(page).gotoHome();
    const h1 = page.getByRole("heading", { level: 1 });
    await Promise.all(roles.map((role) => expect(h1).toContainText(role)));
  });

  test("types the roles one after another, in order", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await new HomePagePO(page).gotoHome();
    const text = page.getByTestId("role-typewriter");
    await expect(text).toHaveText("AI Engineer", { useInnerText: true, timeout: 5000 });
    await expect(text).toHaveText("Tech Lead", { useInnerText: true, timeout: 8000 });
    await expect(text).toHaveText("Cloud Architect", { useInnerText: true, timeout: 8000 });
  });

  test("shows all roles statically with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await new HomePagePO(page).gotoHome();
    await expect(page.getByTestId("role-typewriter")).toHaveText(roles.join(" · "), { useInnerText: true });
    await expect(page.getByTestId("role-typewriter-toggle")).toBeHidden();
  });

  test("hovering the heading freezes the typing until the pointer leaves", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await new HomePagePO(page).gotoHome();
    const text = page.getByTestId("role-typewriter");
    await expect(text).toHaveText("AI Engineer", { useInnerText: true, timeout: 5000 });

    await text.hover();
    const frozen = await text.innerText();
    await page.waitForTimeout(2000);
    await expect(text).toHaveText(frozen, { useInnerText: true, timeout: 100 });

    await page.mouse.move(0, 0);
    await expect(text).toHaveText("Tech Lead", { useInnerText: true, timeout: 8000 });
  });

  test("pausing mid-word shows the whole current role", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await new HomePagePO(page).gotoHome();
    const text = page.getByTestId("role-typewriter");
    await expect(text).not.toHaveText("", { useInnerText: true });

    await page.getByTestId("role-typewriter-toggle").click();

    await expect(text).toHaveText(new RegExp(`^(${roles.join("|")})$`), { useInnerText: true, timeout: 1000 });
  });

  test("the pause button freezes the animation and play resumes it", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await new HomePagePO(page).gotoHome();
    const text = page.getByTestId("role-typewriter");
    await expect(text).toHaveText("AI Engineer", { useInnerText: true, timeout: 5000 });

    // The name stays the same; aria-pressed alone carries the state
    const toggle = page.getByRole("button", { name: "Pause hero animations" });
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    const frozen = await text.innerText();
    await page.waitForTimeout(2000);
    await expect(text).toHaveText(frozen, { useInnerText: true, timeout: 100 });
    await expect(page.locator(".ping")).toHaveCSS("animation-play-state", "paused");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-pressed", "false");
    await expect(text).toHaveText("Tech Lead", { useInnerText: true, timeout: 8000 });
  });
});

test.describe("Hero role typewriter before hydration", () => {
  test.use({ javaScriptEnabled: false });

  test("reduced motion gets the static list on first paint", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.getByTestId("role-typewriter")).toHaveText(roles.join(" · "), {
      useInnerText: true,
    });
  });
});
