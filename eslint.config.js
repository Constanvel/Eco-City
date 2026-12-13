import js from "@eslint/js";
import ts from "typescript-eslint";
export default ts.config(
  {
    ignores: [
      "dist/**",
      "playwright-report/**",
      "test-results/**",
      ".local/**",
    ],
  },
  js.configs.recommended,
  ts.configs.recommended,
);
