import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#080808", // Near-black
        foreground: "#f0f0f0",
        muted: "#666666",
        surface: "#0f0f0f",
        "surface-hover": "#141414",
        border: "rgba(255,255,255,0.06)",
        accent: {
          DEFAULT: "#9d85e8", // Desaturated Violet
          glow: "rgba(157, 133, 232, 0.05)",
        },
      },
      fontFamily: {
        display: ["var(--font-instrument)", "serif"],
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      letterSpacing: {
        tightest: "-.03em",
      },
    },
  },
  plugins: [],
};
export default config;
