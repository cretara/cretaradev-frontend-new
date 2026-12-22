import { expect, test } from "../fixtures/test";

for (const route of ["/", "/about"]) {
  test.describe(`Security headers on ${route}`, () => {
    test("sends the security headers", async ({ request }) => {
      const headers = (await request.get(route)).headers();

      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["cross-origin-opener-policy"]).toBe("same-origin");
      expect(headers["content-security-policy"]).toContain("default-src 'self'");
      expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
      expect(headers["content-security-policy"]).not.toContain("'unsafe-eval'");
    });

    test("loads without breaking its own content security policy", async ({ page }) => {
      const violations: string[] = [];
      page.on("console", (message) => {
        if (/content.security.policy/i.test(message.text())) violations.push(message.text());
      });

      await page.goto(route, { waitUntil: "networkidle" });

      expect(violations).toEqual([]);
    });
  });
}
