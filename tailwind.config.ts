import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          900: "#0c0f17",
          800: "#11151f",
          700: "#171c28",
          600: "#1e2433",
          500: "#2a3042",
        },
        haze: {
          200: "#c9d1e0",
          400: "#8b94a8",
          500: "#6b7488",
        },
        state: {
          greenStable: "#4ade80",
          greenExcited: "#22d3ee",
          yellow: "#facc15",
          red: "#f87171",
          black: "#a78bfa",
        },
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
