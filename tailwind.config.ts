import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // nature greens lead (brand); logo blues (water) are the lesser accent
        brand: {
          50: "#effaf1", 100: "#d7f1dc", 200: "#aee3b8", 300: "#7ccf8f", 400: "#4fb86a", 500: "#2f9e4f",
          600: "#1f8a3f", 700: "#1a6e36", 800: "#15572c", 900: "#0f4023", 950: "#082b17",
        },
        water: {
          50: "#eef7fb", 100: "#d9edf5", 200: "#a2d2e3", 300: "#7bb8d2", 400: "#509dc1", 500: "#2087b5",
          600: "#1478a7", 700: "#195e7b", 800: "#144a62", 900: "#0f3a4d",
        },
        accent: { 300: "#a2d2e3", 400: "#509dc1", 500: "#2087b5", 600: "#1478a7" },
        ink: "#10302a",
        chalk: "#f4faf6",
        band: "#1a6e36",
        aqua: "#2087b5",
        sun: "#aee3b8",
        lav: "#eaf6ee",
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
