import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        lg: "1.5rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      colors: {
        // Palette "Faceless Luxury" — noir profond, vert money néon, accents gold
        ink: {
          950: "#04060A",
          900: "#07090F",
          800: "#0B0E16",
          700: "#11151F",
          600: "#1A1F2D",
          500: "#262C3E",
        },
        money: {
          50:  "#E7FFF1",
          100: "#C2FFDB",
          200: "#86FFB6",
          300: "#3DFF8A",
          400: "#0AFB66",
          500: "#00E25A", // accent principal
          600: "#00B547",
          700: "#008A36",
          800: "#005F25",
          900: "#003E18",
        },
        gold: {
          400: "#F6D86A",
          500: "#E9C24A",
          600: "#C99F2C",
        },
        border: "rgba(255,255,255,0.08)",
        ring: "rgba(0,226,90,0.45)",
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(1200px 600px at 50% -10%, rgba(0,226,90,0.18), transparent 60%)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.04 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        "glow-money": "0 0 0 1px rgba(0,226,90,0.35), 0 10px 60px -10px rgba(0,226,90,0.55), 0 0 80px -20px rgba(0,226,90,0.45)",
        "glow-gold":  "0 0 0 1px rgba(233,194,74,0.35), 0 10px 50px -10px rgba(233,194,74,0.45)",
        "card":       "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 30px 60px -30px rgba(0,0,0,0.6)",
      },
      keyframes: {
        "float-y": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        "shine": {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "fall": {
          "0%":   { transform: "translateY(-10vh) rotate(0deg)",  opacity: "0" },
          "10%":  { opacity: "0.9" },
          "100%": { transform: "translateY(110vh) rotate(360deg)", opacity: "0" },
        },
        "pulse-ring": {
          "0%":   { boxShadow: "0 0 0 0 rgba(0,226,90,0.6)" },
          "70%":  { boxShadow: "0 0 0 14px rgba(0,226,90,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(0,226,90,0)" },
        },
        "marquee": {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "float-y":   "float-y 6s ease-in-out infinite",
        "shine":     "shine 2.4s linear infinite",
        "pulse-ring":"pulse-ring 2.2s cubic-bezier(0.4,0,0.6,1) infinite",
        "marquee":   "marquee 40s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
