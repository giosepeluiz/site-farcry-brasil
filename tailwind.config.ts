import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        fc: {
          bg: "#0d0d0f",
          surface: "#151518",
          elevated: "#1e1e23",
          yellow: "#f9a62a",
          red: "#ed0000",
          cream: "#e8e3ce",
          muted: "#a19d92",
        },
        accent: {
          DEFAULT: "var(--game-accent, #f9a62a)",
          secondary: "var(--game-accent-secondary, #ed0000)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "TitlingGothicFB Comp", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "ken-burns": {
          "0%": { transform: "scale(1.0)" },
          "100%": { transform: "scale(1.08)" },
        },
        "chorizo-run": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "100% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.55s cubic-bezier(0.19, 1, 0.22, 1) forwards",
        "ken-burns": "ken-burns 14s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
