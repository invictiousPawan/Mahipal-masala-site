import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1d0c08",
        maroon: "#4a0d10",
        chili: "#c4161c",
        saffron: "#f0a30a",
        turmeric: "#e9b824",
        gold: "#c9a24a",
        cream: "#fbf4e6",
        beige: "#f0e2c8",
        brown: "#5a3420",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      keyframes: {
        drift: {
          "0%": { transform: "translateY(0) translateX(0)", opacity: "0" },
          "15%": { opacity: "0.9" },
          "100%": { transform: "translateY(-110vh) translateX(30px)", opacity: "0" },
        },
      },
      animation: { drift: "drift linear infinite" },
    },
  },
  plugins: [],
};
export default config;
