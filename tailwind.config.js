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
        line: "rgb(var(--border-rgb) / <alpha-value>)",
        primary: "rgb(var(--accent-primary-rgb) / <alpha-value>)",
        "primary-ink": "rgb(var(--accent-ink-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-danger-rgb) / <alpha-value>)",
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
        7: "0.07",
        12: "0.12",
        98: "0.98",
      },
      boxShadow: {
        surface: "var(--shadow-surface)",
        elevated: "var(--shadow-elevated)",
      },
    },
  },
  plugins: [],
}
