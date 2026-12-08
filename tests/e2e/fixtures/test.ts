import { test as base, expect } from "@playwright/test";

/**
 * Third-party hosts whose failing sub-resources are tolerated:
 * - images.credly.com: external Credly badge CDN
 */
const ALLOWED_RESOURCE_HOSTS = new Set(["images.credly.com"]);

/**
 * Path prefixes on this app's own origin (never other origins) whose failing
 * requests are tolerated:
 * - /_vercel/insights/: Vercel Web Analytics script, served only on Vercel
 *   (`@vercel/analytics`), so it 404s under a local or CI `next start`
 */
const ALLOWED_RESOURCE_PATH_PREFIXES = ["/_vercel/insights/"];

const isAllowedResourceUrl = (rawUrl: string, appOrigin: string) => {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return false;
  }
  return (
    ALLOWED_RESOURCE_HOSTS.has(url.hostname) ||
    (url.origin === appOrigin &&
      ALLOWED_RESOURCE_PATH_PREFIXES.some((prefix) => url.pathname.startsWith(prefix)))
  );
};

/**
 * Browser "Failed to load resource" messages do not include the URL in the text,
 * so the failing request's location is checked instead.
 */
const isAllowedConsoleError = (
  msg: { text(): string; location(): { url: string } },
  appOrigin: string,
) =>
  msg.text().includes("Failed to load resource") &&
  isAllowedResourceUrl(msg.location().url, appOrigin);

/**
 * Extends the base test with a console.error / pageerror trap. Any uncaught
 * page error or console error not on the allowlist fails the test at teardown.
 */
export const test = base.extend<{ errorGuard: void }>({
  errorGuard: [
    async ({ page, baseURL }, use) => {
      const appOrigin = new URL(baseURL ?? "http://127.0.0.1:3000").origin;
      const errors: string[] = [];

      page.on("pageerror", (error) => {
        errors.push(`pageerror: ${error.message}`);
      });

      page.on("console", (msg) => {
        if (msg.type() !== "error") return;
        if (!isAllowedConsoleError(msg, appOrigin)) errors.push(`console.error: ${msg.text()}`);
      });

      await use();

      expect(errors, "unexpected page/console errors").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
export type { Page } from "@playwright/test";
