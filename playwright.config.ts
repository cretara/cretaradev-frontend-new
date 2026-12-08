import { defineConfig, devices } from "@playwright/test";

const port = 3000;
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests/e2e/specs",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // A test that only passes on retry is reported as a failure in CI, not hidden
  failOnFlakyTests: !!process.env.CI,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 7_000,
  },
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }], ["list"]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium-desktop",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
    {
      name: "chromium-mobile",
      use: {
        ...devices["Pixel 7"],
      },
    },
    {
      // Edge device profile on the Chromium engine (no msedge channel needed in CI)
      name: "edge-desktop",
      use: {
        ...devices["Desktop Edge"],
      },
    },
    {
      name: "firefox-desktop",
      use: {
        ...devices["Desktop Firefox"],
      },
    },
    {
      name: "webkit-desktop",
      use: {
        ...devices["Desktop Safari"],
      },
    },
  ],
  webServer: {
    // Production build avoids the Tailwind v4 dev-mode JIT resolve race that
    // flakes under parallel worker cold-start. CSS is compiled once at build.
    // In CI the workflow builds in a dedicated step, so only start the server here.
    command: process.env.CI
      ? "npm run start -- --hostname 127.0.0.1 --port 3000"
      : "npm run build && npm run start -- --hostname 127.0.0.1 --port 3000",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    // Covers `npm run build` (≈6 min on the local dev machine) + server start
    timeout: 600_000,
  },
  outputDir: "test-results",
});
