import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#05030f",
        "background-light": "#0b0820",
        "accent-orange": "#ff6f3c",
        "accent-orange-dark": "#e05826",
        "deep-purple": "#1b1235",
        "neon-purple": "#7c3aed"
      },
      fontFamily: {
        display: ["var(--font-poppins)", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui"],
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "system-ui"]
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 111, 60, 0.35)",
        "glow-strong": "0 0 50px rgba(124, 58, 237, 0.45)"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: 0.75, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.02)" }
        },
        slideFade: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        }
      },
      animation: {
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        slideFade: "slideFade 0.6s ease forwards"
      }
    }
  },
  plugins: []
};

export default config;
