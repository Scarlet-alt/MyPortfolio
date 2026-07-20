import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#FCFBF8", // warm white background
        surface: "#FFFFFF",
        ink: "#1A1815", // near black primary text
        muted: "#6B6560", // soft neutral grey secondary text
        line: "#EAE6DF", // subtle warm grey border
        gold: {
          DEFAULT: "#E0A526", // warm golden accent
          soft: "#F5D888",
          deep: "#C4881A",
          wash: "#FBF3DE",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,24,21,0.04), 0 12px 28px -12px rgba(26,24,21,0.10)",
        "card-hover":
          "0 2px 4px rgba(26,24,21,0.05), 0 24px 48px -16px rgba(26,24,21,0.16)",
        soft: "0 10px 40px -18px rgba(26,24,21,0.18)",
      },
      borderRadius: {
        card: "18px",
      },
      maxWidth: {
        content: "1180px",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        floatyAlt: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        floaty: "floaty 9s ease-in-out infinite",
        floatyAlt: "floatyAlt 11s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
