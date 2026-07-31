import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0F5132",
          50: "#EAF6EE",
          100: "#CFEAD9",
          200: "#9FD5B4",
          300: "#6FC090",
          400: "#3FAB6C",
          500: "#1E8C4E",
          600: "#0F5132",
          700: "#0C3F27",
          800: "#092D1C",
          900: "#061B11",
        },
        leaf: {
          DEFAULT: "#16A34A",
          50: "#EAFBF1",
          100: "#C9F3DB",
          400: "#3FC372",
          500: "#16A34A",
          600: "#12833B",
          700: "#0E622C",
        },
        volt: {
          DEFAULT: "#FACC15",
          50: "#FFFBEB",
          100: "#FEF3C7",
          300: "#FDE047",
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
        },
        paper: "#FBFBF6",
        ink: {
          DEFAULT: "#0B1210",
          800: "#101A16",
          900: "#0B1210",
        },
        slate: {
          muted: "#5B6B63",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(15,81,50,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,81,50,0.06) 1px, transparent 1px)",
        "sun-glow":
          "radial-gradient(ellipse at top, rgba(250,204,21,0.18), transparent 60%)",
      },
      boxShadow: {
        panel: "0 8px 30px -8px rgba(9,45,28,0.25)",
        "panel-lg": "0 25px 60px -15px rgba(9,45,28,0.35)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "draw-line": {
          from: { strokeDashoffset: "1000" },
          to: { strokeDashoffset: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        "draw-line": "draw-line 2.4s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-soft": "pulseSoft 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
