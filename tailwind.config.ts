import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#04152D", 900: "#0A2647" },
        ocean: { 600: "#0E5A8A", 500: "#1B76B3" },
        "cyan-glow": "#56B4E9",
        ice: { 200: "#CBE3F5", 100: "#DDF0FC" },
        "canvas-bg": "#F4F9FD",
        steel: { 500: "#648CAD", 600: "#4F7FA8", 700: "#305B80", 800: "#1A3E61", 900: "#0C3456" },
        mist: { 100: "#EAF3FA", 200: "#B9D3E7", 300: "#ADD2E4" },
      },
      fontFamily: {
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: { tightest: "-0.03em" },
      keyframes: {
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(30px,-24px,0)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(1.7)", opacity: "0" },
        },
        orbit: { to: { transform: "rotate(360deg)" } },
        markTilt: { "0%,100%": { transform: "rotateY(-16deg)" }, "50%": { transform: "rotateY(16deg)" } },
        bracket: { "0%,100%": { opacity: "1", transform: "scale(1)" }, "50%": { opacity: "0.55", transform: "scale(1.06)" } },
        sweep: { from: { transform: "translateX(-120%)" }, to: { transform: "translateX(220%)" } },
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s ease-out infinite",
        orbit: "orbit 9s linear infinite",
        sweep: "sweep 1.1s ease-in-out 1",
        "mark-tilt": "markTilt 3.2s ease-in-out infinite",
        bracket: "bracket 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
