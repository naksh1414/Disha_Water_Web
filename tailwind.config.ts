import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff", 100: "#d9eaff", 200: "#b8d8ff", 300: "#85bcff", 400: "#4d9bff", 500: "#1f7af0",
          600: "#1560d4", 700: "#124aa6", 800: "#0f3a80", 900: "#0a2a5e", 950: "#061a3d",
        },
        accent: { 300: "#67e8f9", 400: "#22d3ee", 500: "#06b6d4", 600: "#0891b2" },
        ink: "#061a3d",
      },
      fontFamily: { sans: ["var(--font-jakarta)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
