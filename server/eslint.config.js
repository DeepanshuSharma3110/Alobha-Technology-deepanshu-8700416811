import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],       // Lint all JS files
    plugins: { js },
    extends: ["js/recommended"],        // Base recommended rules
    languageOptions: {
      globals: globals.node,            // Node.js globals (process, __dirname, etc.)
    },
    rules: {
      "no-console": "off",              // Allow console.log (common in backend)
      "prefer-const": "warn",           // Encourage const usage
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }], // Ignore unused args starting with _
    },
  },
]);
