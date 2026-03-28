/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        earth: {
          50:  "#fdf6ee",
          100: "#f5e4c8",
          200: "#e8c899",
          300: "#d4a060",
          400: "#b87d35",
          500: "#8c5c1e",
          600: "#6b4215",
          700: "#4a2d0d",
          800: "#2e1b07",
          900: "#180d02",
        },
        river: {
          50:  "#e8f4fb",
          100: "#b8dcf1",
          200: "#7fbde3",
          300: "#3d96cf",
          400: "#1a6fa8",
          500: "#0d4e7c",
          600: "#083858",
          700: "#042438",
        },
        danger: "#c0392b",
        warn:   "#d4841a",
        safe:   "#27ae60",
      },
    },
  },
  plugins: [],
};
