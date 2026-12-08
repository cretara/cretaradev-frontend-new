import { test as base, expect } from "@playwright/test";

/**
 * Substrings of console.error / pageerror messages that are known-benign in
 * this app and must NOT fail a test. Keep this list tight — every entry is a
 * blind spot. Main source of noise is the external Credly badge CDN.
 */
/** Hosts whose failing sub-resources are tolerated (external Credly badge CDN). */
const ALLOWED_RESOURCE_HOSTS = ["images.credly.com"];

const isAllowedMessage = (message: string) =>
  message.toLowerCase().includes("images.credly.com");

/**
 * Browser "Failed to load resource" messages do not include the URL in the text,
 * so the failing request's location is checked instead.
 */
const isAllowedConsoleError = (msg: { text(): string; location(): { url: string } }) => {
  if (isAllowedMessage(msg.text())) return true;
  if (!msg.text().includes("Failed to load resource")) return false;
  const { url } = msg.location();
  return ALLOWED_RESOURCE_HOSTS.some((host) => url.includes(host));
};

/**
 * Extends the base test with a console.error / pageerror trap. Any uncaught
 * page error or console error not on the allowlist fails the test at teardown,
 * so silent JS errors can no longer pass.
 */
export const test = base.extend<{ errorGuard: void }>({
  errorGuard: [
    async ({ page }, use) => {
      const errors: string[] = [];

      page.on("pageerror", (error) => {
        const message = error.message ?? String(error);
        if (!isAllowedMessage(message)) errors.push(`pageerror: ${message}`);
      });

      page.on("console", (msg) => {
        if (msg.type() !== "error") return;
        if (!isAllowedConsoleError(msg)) errors.push(`console.error: ${msg.text()}`);
      });

      await use();

      expect(errors, "unexpected page/console errors").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
