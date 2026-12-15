// tailwind.config.ts
import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Google Sans", "Roboto", "Arial", "sans-serif"],
        sans: ["var(--font-sans)", "Roboto", "-apple-system", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "Roboto Mono", "ui-monospace", "monospace"],
        nastaleeq: ["var(--font-nastaleeq)", "Noto Nastaliq Urdu", "serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
