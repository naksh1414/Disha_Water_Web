import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // accent blue; same role as the LNG site's red accent
        brand: {
          50: "#eef4ff", 100: "#dbe7ff", 200: "#bcd2fd", 300: "#8ab1fa", 400: "#5688f3", 500: "#2f66e6",
          600: "#1b4fcf", 700: "#173fa6", 800: "#163584", 900: "#142a63", 950: "#0e1b43",
        },
        accent: { 300: "#67e8f9", 400: "#22d3ee", 500: "#06b6d4", 600: "#0891b2" },
        ink: "#14213d",
        chalk: "#f7f9fc",
        band: "#2d5ba6",
        aqua: "#0ea5b7",
        sun: "#fdcc2d",
        lav: "#f1eefb",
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
