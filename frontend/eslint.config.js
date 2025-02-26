import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ["dist"] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      "camelcase": ["off"],
        "import/first": ["warn"],
        "no-return-assign": ["warn"],
        "no-use-before-define": ["warn"],
        "arrow-body-style": 0,
        "no-plusplus": 0,
        "arrow-parens": ["error", "as-needed"],
        "class-methods-use-this": ["off"],
        "@typescript-eslint/no-explicit-any": 0,
        "@typescript-eslint/no-use-before-define": ["warn"],
        "@typescript-eslint/explicit-function-return-type": 0,
        "@typescript-eslint/interface-name-prefix": 0,
        "@typescript-eslint/prefer-interface": 0,
        "@typescript-eslint/array-type": 0,
        "@typescript-eslint/explicit-member-accessibility": "off",
        "@typescript-eslint/ban-ts-comment": "off",
        "@typescript-eslint/no-empty-function": "off",
        "@typescript-eslint/explicit-module-boundary-types": "off",
        "@typescript-eslint/no-non-null-assertion": "off",
        "dot-notation": 1,
        "@typescript-eslint/no-empty-interface": ["warn"]
    },
    settings: {
        "import/core-modules": [ "fe-root/constants/routes"],
        "import/resolver": {
            "node": {
                "extensions": [
                    ".js",
                    ".jsx",
                    ".ts",
                    ".tsx"
                ],
                "moduleDirectory": [
                    "node_modules",
                    "app/"
                ]
            }
        }
    }
  }
)
