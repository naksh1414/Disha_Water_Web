import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // from the logo (recoloured to green): #1f8a3f / #1a6e36 / #2f9e4f / #4fb86a / #aee3b8 on white
        brand: {
          50: "#effaf1", 100: "#d7f1dc", 200: "#aee3b8", 300: "#7ccf8f", 400: "#4fb86a", 500: "#2f9e4f",
          600: "#1f8a3f", 700: "#1a6e36", 800: "#15572c", 900: "#0f4023", 950: "#082b17",
        },
        accent: { 300: "#aee3b8", 400: "#4fb86a", 500: "#2f9e4f", 600: "#1f8a3f" },
        ink: "#10281a",
        chalk: "#f4faf5",
        band: "#1a6e36",
        aqua: "#2f9e4f",
        sun: "#aee3b8",
        lav: "#eaf6ec",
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
