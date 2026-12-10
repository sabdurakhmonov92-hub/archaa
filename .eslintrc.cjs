module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "import"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:import/typescript",
  ],
  env: {
    node: true,
    es2023: true,
  },
  rules: {
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "@typescript-eslint/no-explicit-any": "warn",
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["**/apps/*/**"],
            message: "I-1: apps cannot import from other apps.",
          },
          {
            group: ["@sa/*/src/*", "@sa/*/src/**"],
            message: "I-2: Import packages only via their public index.ts entrypoint.",
          },
          {
            group: ["@sa/telegram"],
            message: "I-4: @sa/telegram may ONLY be imported by apps/sender.",
          },
        ],
      },
    ],
  },
  overrides: [
    {
      files: ["apps/sender/**/*.ts", "packages/telegram/**/*.ts"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["**/apps/*/**"],
                message: "I-1: apps cannot import from other apps.",
              },
              {
                group: ["@sa/*/src/*", "@sa/*/src/**"],
                message: "I-2: Import packages only via their public index.ts entrypoint.",
              },
            ],
          },
        ],
      },
    },
    {
      files: ["packages/core/src/modules/**/*.ts"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: [
                  "../*/api*",
                  "../*/service*",
                  "../*/repo*",
                  "../*/events*",
                  "../*/types*",
                ],
                message: "I-3: Core modules must import sibling modules only via their index.ts barrel.",
              },
              {
                group: ["@sa/telegram"],
                message: "I-4: @sa/telegram may ONLY be imported by apps/sender.",
              },
              {
                group: ["@sa/*/src/*", "@sa/*/src/**"],
                message: "I-2: Import packages only via their public index.ts entrypoint.",
              },
            ],
          },
        ],
      },
    },
    {
      files: ["packages/contracts/**/*.ts", "packages/config/**/*.ts"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["@sa/db", "@sa/events", "@sa/cache", "@sa/core", "@sa/telegram", "@sa/security"],
                message: "I-5: contracts/config cannot depend on infrastructure or domain packages.",
              },
            ],
          },
        ],
      },
    },
    {
      files: ["apps/miniapp/**/*.ts", "apps/miniapp/**/*.tsx"],
      env: {
        browser: true,
        node: false,
      },
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["@sa/db", "@sa/events", "@sa/cache", "@sa/telegram", "@sa/core", "@sa/security", "@sa/observability"],
                message: "I-6: Frontend miniapp cannot import server-side backend packages.",
              },
            ],
          },
        ],
      },
    },
  ],
  ignorePatterns: ["dist", "build", "node_modules", "*.cjs"],
};
