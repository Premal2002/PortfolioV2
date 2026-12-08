import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import { defineConfig, globalIgnores } from "eslint/config";

// This project is plain JSX, not TypeScript. The original config only matched
// `**/*.{ts,tsx}`, so `npm run lint` passed over an empty file set — the gate
// looked green while checking nothing at all. Both sets are covered now.
export default defineConfig([
  globalIgnores(["dist", "node_modules"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      // Components are referenced as JSX (<item.icon />) which the base no-unused-vars
      // rule cannot see through without the React plugin; keep it as a warning.
      "no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^React$" },
      ],
    },
  },
  {
    files: ["*.config.js", "vite.config.ts", "postcss.config.cjs"],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
]);
