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
        display: ["Jameel Noori Nastaleeq", "var(--font-display)", "Google Sans", "Roboto", "Arial", "sans-serif"],
        sans: ["Jameel Noori Nastaleeq", "var(--font-sans)", "Roboto", "-apple-system", "Arial", "sans-serif"],
        mono: ["Jameel Noori Nastaleeq", "var(--font-mono)", "Roboto Mono", "ui-monospace", "monospace"],
        nastaleeq: ["Jameel Noori Nastaleeq", "var(--font-nastaleeq)", "Noto Nastaliq Urdu", "serif"],
      },
    },
  },
  plugins: [tailwindcssAnimate],
};

export default config;
