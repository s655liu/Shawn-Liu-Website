/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--bg-canvas-rgb) / <alpha-value>)",
        surface: {
          1: "rgb(var(--bg-surface-1-rgb) / <alpha-value>)",
          2: "rgb(var(--bg-surface-2-rgb) / <alpha-value>)",
        },
        ink: {
          primary: "rgb(var(--fg-primary-rgb) / <alpha-value>)",
          secondary: "rgb(var(--fg-secondary-rgb) / <alpha-value>)",
          muted: "rgb(var(--fg-muted-rgb) / <alpha-value>)",
        },
        primary: "#5eead4",
        "primary-ink": "#061311",
        accent: "#f43f5e",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        heading: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        inter: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      opacity: {
        2: "0.02",
        12: "0.12",
        98: "0.98",
      },
      boxShadow: {
        surface: "0 16px 40px -16px rgba(0, 0, 0, 0.65)",
        elevated: "0 20px 48px -12px rgba(0, 0, 0, 0.78)",
      },
    },
  },
  plugins: [],
}
