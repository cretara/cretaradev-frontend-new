import { expect, Locator, Page } from "@playwright/test";
import { toTestId } from "@/lib/testId";

/** How long the labels are watched to tell a turning globe from a still one */
const WATCH_MS = 400;

export class SkillsGlobePO {
  readonly stage: Locator;
  readonly canvas: Locator;
  readonly labelLayer: Locator;
  readonly labels: Locator;
  readonly toggle: Locator;

  constructor(private readonly page: Page) {
    this.stage = page.getByTestId("skills-globe");
    this.canvas = this.stage.locator("canvas");
    this.labelLayer = page.getByTestId("skills-globe-labels");
    this.labels = this.labelLayer.locator("[data-testid^='globe-label-']");
    this.toggle = page.getByTestId("skills-globe-toggle");
  }

  categoryButton(title: string) {
    return this.page.getByTestId(`globe-category-${toTestId(title)}`);
  }

  /** Scrolls the globe into view and waits for its lazy chunk to render */
  async reveal() {
    await this.stage.evaluate((element) => element.scrollIntoView({ block: "center", behavior: "instant" }));
    await expect(this.labels.first()).toBeAttached();
  }

  async pause() {
    await this.toggle.click();
    await expect(this.toggle).toHaveAttribute("aria-pressed", "true");
  }

  /*
   * The two counters below override DOM properties on the instances, so they only see
   * direct reads of `layer.clientWidth` and `label.style`. If GlobeStage starts caching
   * them or measures another way, update these or their tests will pass for nothing.
   */

  /** How often the label layer is measured over a short watch */
  countLayoutReads() {
    return this.labelLayer.evaluate(async (stage, watch) => {
      const layer = stage.lastElementChild as HTMLElement;
      const width = layer.clientWidth;
      let reads = 0;
      Object.defineProperty(layer, "clientWidth", {
        configurable: true,
        get: () => {
          reads += 1;
          return width;
        },
      });
      await new Promise((resolve) => setTimeout(resolve, watch));
      delete (layer as { clientWidth?: number }).clientWidth;
      return reads;
    }, WATCH_MS);
  }

  /** How often any label's style is assigned over a short watch, changed or not */
  countLabelWrites() {
    return this.labelLayer.evaluate(async (stage, watch) => {
      let writes = 0;
      const labels = Array.from(stage.lastElementChild!.children) as HTMLElement[];
      labels.forEach((label) => {
        const style = label.style;
        Object.defineProperty(label, "style", {
          configurable: true,
          get: () => {
            writes += 1;
            return style;
          },
        });
      });
      await new Promise((resolve) => setTimeout(resolve, watch));
      labels.forEach((label) => delete (label as { style?: unknown }).style);
      return writes;
    }, WATCH_MS);
  }

  positions() {
    return this.labels.evaluateAll((labels) => labels.map((label) => (label as HTMLElement).style.transform).join());
  }

  async expectMoving() {
    const start = await this.positions();
    await expect.poll(() => this.positions()).not.toBe(start);
  }

  /** Polls so that a turn already in progress can settle first */
  async expectStill() {
    await expect
      .poll(async () => {
        const start = await this.positions();
        await this.page.waitForTimeout(WATCH_MS);
        return (await this.positions()) === start;
      })
      .toBe(true);
  }

  /** The named labels are shown, centred around the middle of the globe */
  async expectInFront(skillIds: string[]) {
    const labels = skillIds.map((id) => this.page.getByTestId(`globe-label-${id}`));
    await Promise.all(labels.map((label) => expect(label).toBeVisible()));
    await expect
      .poll(async () => {
        const stage = (await this.stage.boundingBox())!;
        const boxes = await Promise.all(labels.map((label) => label.boundingBox()));
        const mean = boxes.reduce((sum, box) => sum + box!.x + box!.width / 2, 0) / boxes.length;
        return Math.abs(mean - (stage.x + stage.width / 2)) / stage.width;
      })
      .toBeLessThan(0.1);
  }
}
