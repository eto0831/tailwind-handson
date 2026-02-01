const defaultTheme = require("tailwindcss/defaultTheme");
const plugin = require("tailwindcss/plugin");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"], // 変更箇所
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter var", ...defaultTheme.fontFamily.sans],
        mono: ["Fira Code", ...defaultTheme.fontFamily.mono],
      },
      colors: {
        "laravel-red": "#F05340",
        "vue-green": "#42b883",
        "custom-blue": "#1E40AF",
        "custom-green": {
          light: "#6EE7B7",
          DEFAULT: "#10B981",
          dark: "#047857",
        },
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      addUtilities({
        ".writing-vertical-rl": {
          "writing-mode": "vertical-rl",
        },
      });
    }),
  ],
};
