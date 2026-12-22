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

  test("the pause button freezes the animation and play resumes it", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await new HomePagePO(page).gotoHome();
    const text = page.getByTestId("role-typewriter");
    await expect(text).toHaveText("AI Engineer", { useInnerText: true, timeout: 5000 });

    await page.getByRole("button", { name: "Pause role animation" }).click();
    const frozen = await text.innerText();
    await page.waitForTimeout(2000);
    await expect(text).toHaveText(frozen, { useInnerText: true, timeout: 100 });

    await page.getByRole("button", { name: "Play role animation" }).click();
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
