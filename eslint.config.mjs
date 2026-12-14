import { defineConfig } from "eslint/config";
import { base, generated, typeChecked } from "@stream-io/js-config/eslint";

export default defineConfig(
  base,
  typeChecked({
    tsconfigRootDir: import.meta.dirname,
    project: ["./tsconfig.eslint.json"],
  }),
  generated(["src/gen/**/*.ts"]),
  {
    // TODO(js-config): `base` ships @eslint/js 9's `recommended`; these are the rules ESLint 10's
    // `recommended` adds (0 violations).
    rules: {
      "no-unassigned-vars": "error",
      "no-useless-assignment": "error",
      "preserve-caught-error": "error",
    },
  },
  {
    // Generated OpenAPI output: regenerating it would revert any manual fix.
    files: ["src/gen/**/*.ts"],
    rules: {
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
    },
  },
  {
    // These read raw, untyped JSON: API error payloads and test fixtures.
    files: ["src/ApiClient.ts", "__tests__/**/*.ts"],
    // The docs snippet tests keep the strict rules.
    ignores: ["__tests__/docs-snippets/**"],
    rules: {
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
    },
  },
  {
    // The snippet regions are copied verbatim from the docs (`yarn test:docs:sync` checks they
    // match), so a rename or rewrite here has to land in the docs first.
    files: ["__tests__/docs-snippets/pages/**/*.ts"],
    rules: {
      "@typescript-eslint/no-shadow": "off",
      "object-shorthand": "off",
    },
  },
);
