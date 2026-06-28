import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f3f7f1",
          100: "#e4ecdf",
          500: "#55734c",
          700: "#324a33",
          900: "#162417"
        },
        stoneInk: "#20231f",
        trail: "#b36b35",
        rice: "#f7f3ea"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(32, 35, 31, 0.10)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Noto Serif SC", "Songti SC", "serif"]
      }
    },
  },
  plugins: [],
} satisfies Config;
