/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        "primary-hover": "#1d4ed8",
        "primary-soft": "#93c5fd",
        secondary: "#64748b",
        surface: "#f8fafc",
        "surface-elevated": "#ffffff",
        "text-primary": "#0f172a",
        "text-secondary": "#475569",
        border: "#e2e8f0",
        muted: "#94a3b8",
        success: "#22c55e",
        warning: "#f59e0b",
      },
    },
  },
  plugins: [],
};
