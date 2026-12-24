import { skillCategories } from "@/app/constants/skill-categories";
import { toTestId } from "@/lib/testId";
import { scan } from "../fixtures/a11y";
import { expect, test } from "../fixtures/test";
import { HomePagePO } from "../pages/HomePagePO";

const skillNames = skillCategories.flatMap((category) => category.skills.map((skill) => skill.name));
const lastCategory = skillCategories.at(-1)!;

test.describe("Skills globe", () => {
  test("loads only once it is on screen, without shifting the layout", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;

    await expect(globe.canvas).toHaveCount(0);
    await expect(globe.labels).toHaveCount(0);
    const before = await globe.stage.boundingBox();

    await globe.reveal();

    const after = await globe.stage.boundingBox();
    expect(after?.height).toBe(before?.height);
    expect(after?.width).toBe(before?.width);
  });

  test("has a label for every skill, hidden from assistive technology", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    await home.skills.globe.reveal();

    await expect(home.skills.globe.labels).toHaveText(skillNames);
    await expect(home.skills.globe.labelLayer).toHaveAttribute("aria-hidden", "true");
  });

  test("brings the picked category to the front", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();
    await globe.pause();

    const button = globe.categoryButton(lastCategory.title);
    await button.focus();
    await page.keyboard.press("Enter");

    await expect(button).toHaveAttribute("aria-pressed", "true");
    await globe.expectInFront(lastCategory.skills.map((skill) => toTestId(skill.name)));
  });

  test("keeps the section heading", async ({ page }) => {
    await new HomePagePO(page).gotoHome();

    await expect(page.locator("#skills").getByRole("heading", { level: 2 })).toHaveText(
      "Measured in years of works and experience.",
    );
  });

  test("never reads the layout while turning", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();
    await globe.expectMoving();

    expect(await globe.countLayoutReads()).toBe(0);
  });

  test("stops drawing while paused, and redraws after a resize", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();
    await globe.pause();
    await globe.expectStill();

    expect(await globe.countLabelWrites()).toBe(0);

    const before = await globe.positions();
    await page.setViewportSize({ width: 320, height: 720 });
    // The reflow can scroll the globe away, and nothing is drawn off screen
    await globe.reveal();
    await expect.poll(() => globe.positions()).not.toBe(before);
  });

  test("can be paused and resumed", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();
    await globe.expectMoving();

    await globe.pause();
    await globe.expectStill();

    await globe.toggle.click();
    await expect(globe.toggle).toHaveAttribute("aria-pressed", "false");
    await globe.expectMoving();
  });

  test("stops moving while off screen", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(globe.stage).not.toBeInViewport();

    await globe.expectStill();
  });

  test("survives a theme change", async ({ page }) => {
    const home = new HomePagePO(page);
    await home.gotoHome();
    await home.skills.globe.reveal();

    await home.header.toggleTheme();

    await expect(home.skills.globe.canvas).toHaveCount(1);
    await expect(home.skills.globe.labels).toHaveCount(skillNames.length);
    await home.skills.globe.expectMoving();
  });

  test("still shows the labels without WebGL", async ({ page }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest) {
        return type.includes("webgl") ? null : original.call(this, type, ...rest);
      } as typeof original;
    });
    const home = new HomePagePO(page);
    await home.gotoHome();

    await home.skills.globe.reveal();

    await expect(home.skills.globe.labels).toHaveCount(skillNames.length);
    await home.skills.globe.expectMoving();
  });

  test("keeps the globe and its controls inside a narrow screen", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    const home = new HomePagePO(page);
    await home.gotoHome();
    const globe = home.skills.globe;
    await globe.reveal();

    const controls = [globe.stage, globe.toggle, ...skillCategories.map(({ title }) => globe.categoryButton(title))];
    const boxes = await Promise.all(controls.map((control) => control.boundingBox()));

    boxes.forEach((box) => {
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(320);
    });
  });

  test.describe("with reduced motion", () => {
    test.use({ reducedMotion: "reduce" });

    test("stays still, offers no pause button and still turns to a category", async ({ page }) => {
      const home = new HomePagePO(page);
      await home.gotoHome();
      const globe = home.skills.globe;
      await globe.reveal();

      await expect(globe.toggle).toBeHidden();
      await globe.expectStill();

      await globe.categoryButton(lastCategory.title).click();
      await globe.expectInFront(lastCategory.skills.map((skill) => toTestId(skill.name)));
    });

    test("has no WCAG A/AA violations in either theme", async ({ page }) => {
      const home = new HomePagePO(page);
      await home.gotoHome();
      await home.skills.globe.reveal();
      expect((await scan(page)).violations).toEqual([]);

      await home.header.toggleTheme();
      await expect(page.locator("html")).toHaveClass(/\bdark\b/);
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((animation) => animation instanceof CSSTransition)
            .map((transition) => transition.finished.catch(() => undefined)),
        ),
      );
      expect((await scan(page)).violations).toEqual([]);
    });
  });
});
