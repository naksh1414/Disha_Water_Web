import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // from the logo: #1478A7 / #195E7B / #2087B5 / #509DC1 / #A2D2E3 on white
        brand: {
          50: "#eef7fb", 100: "#d9edf5", 200: "#a2d2e3", 300: "#7bb8d2", 400: "#509dc1", 500: "#2087b5",
          600: "#1478a7", 700: "#195e7b", 800: "#144a62", 900: "#0f3a4d", 950: "#0a2733",
        },
        accent: { 300: "#a2d2e3", 400: "#509dc1", 500: "#2087b5", 600: "#1478a7" },
        ink: "#0f2f3f",
        chalk: "#f4f9fb",
        band: "#195e7b",
        aqua: "#2087b5",
        sun: "#a2d2e3",
        lav: "#eaf4f9",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "ui-sans-serif", "system-ui", "sans-serif"],
        heading: ["var(--font-bricolage)", "var(--font-figtree)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
