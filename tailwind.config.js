/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-canvas)",
        surface: {
          1: "var(--bg-surface-1)",
          2: "var(--bg-surface-2)",
        },
        ink: {
          primary: "var(--fg-primary)",
          secondary: "var(--fg-secondary)",
          muted: "var(--fg-muted)",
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
      boxShadow: {
        surface: "0 16px 40px -16px rgba(0, 0, 0, 0.65)",
        elevated: "0 20px 48px -12px rgba(0, 0, 0, 0.78)",
      },
    },
  },
  plugins: [],
}
