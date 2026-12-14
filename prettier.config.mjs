import base from "@stream-io/js-config/prettier";

/** @type {import("prettier").Config} */
export default {
  ...base,
  // Everything but TypeScript sources keeps Prettier's default double quotes; `.ts` files use
  // single quotes (they used to get them from `quote_type = single` in .editorconfig, which this
  // config file now takes precedence over).
  singleQuote: false,
  overrides: [{ files: "*.ts", options: { singleQuote: true } }],
};
