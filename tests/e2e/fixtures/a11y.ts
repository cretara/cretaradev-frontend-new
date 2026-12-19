import {Page} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

export function scan(page: Page): ReturnType<AxeBuilder["analyze"]> {
    return new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
}