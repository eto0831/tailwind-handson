import js from "@eslint/js";
import betterTailwindcss from "eslint-plugin-better-tailwindcss";

export default [
  // ✅ 1) HTMLは一旦無視（後で必要ならHTML用プラグインを足す）
  { ignores: ["**/*.html"] },

  // ✅ 2) 通常のJSルール（ブラウザ前提）
  js.configs.recommended,

  // ✅ 3) Node用（CJS configファイルはここで許可）
  {
    files: ["**/*.config.js", "tailwind.config.js", "postcss.config.js"],
    languageOptions: {
      globals: {
        module: "readonly",
        require: "readonly",
      },
    },
  },

  // ✅ 4) Tailwindクラス検査（JS/TS/JSX/TSXだけ）
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    plugins: {
      "better-tailwindcss": betterTailwindcss,
    },
    rules: {
      ...betterTailwindcss.configs["recommended-error"].rules,
    },
  },
];
