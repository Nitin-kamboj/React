import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";

/** @type {import("eslint").Linter.FlatConfig[]} */
export default [
  js.configs.recommended,

  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser, // window, document, fetch, etc.
        ...globals.node,    // process, __dirname, etc. (safe even for React)
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },

  prettier, // turns off formatting rules that conflict with Prettier
];
