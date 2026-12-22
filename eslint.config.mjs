import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTypeScript,
  {
    // Global ignores: an object with only `ignores` applies to every block
    ignores: ["playwright-report/**", "test-results/**", ".playwright/**", ".remember/**"],
  },
  {
    // Specs must use the fixture so the console/pageerror guard always applies
    files: ["tests/e2e/specs/**/*.ts", "src/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@playwright/test",
              message: "Import test/expect from ../fixtures/test to keep the error guard.",
            },
          ],
        },
      ],
    },
  },
];

export default eslintConfig;
