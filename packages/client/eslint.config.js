// @ts-check

import eslint from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import { importX } from "eslint-plugin-import-x";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/**", "scripts/**", "worklets/**"]),
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    plugins: { "import-x": importX },
    settings: {
      "import-x/extensions": [".ts", ".tsx", ".js", ".jsx"],
      "import-x/resolver": {
        typescript: true,
      },
    },
    rules: {
      "import-x/no-cycle": "error",
      // A leading underscore marks a parameter, variable or caught error that
      // is intentionally unused (for example to satisfy a callback signature).
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      // Pre-existing issues — enable incrementally
      "@typescript-eslint/no-explicit-any": "off",
    },
  }
);
