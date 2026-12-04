import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: "#173F32", deep: "#102E24" },
        sage: { DEFAULT: "#A7B69A", light: "#E8EDDF" },
        cream: "#FAF7F0",
        beige: "#F0E4D6",
        terra: { DEFAULT: "#914522", dark: "#7A3A1C" },
        gold: "#D6AE75",
        ink: "#202D27",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(23,63,50,0.18)",
        lift: "0 24px 60px -18px rgba(23,63,50,0.28)",
      },
      keyframes: {
        drift: { "0%,100%": { transform: "translateY(0) rotate(0deg)" }, "50%": { transform: "translateY(-14px) rotate(3deg)" } },
        kenburns: { "0%": { transform: "scale(1.06)" }, "100%": { transform: "scale(1)" } },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        kenburns: "kenburns 14s ease-out forwards",
      },
    },
  },
  plugins: [],
} satisfies Config;
