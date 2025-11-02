import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}", "./src/styles/**/*.{css}", "./src/shared/ui/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        sans: ["Roboto", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
      },
      borderRadius: {
        '10': '10px',
      },
      colors: {
        // Background colors
        canvas: "var(--color-canvas)",
        "canvas-muted": "var(--color-canvas-muted)",
        overlay: "var(--color-overlay)",
        "overlay-secondary": "var(--color-overlay-secondary)",
        "brand-accent": "var(--color-brand-accent)",
        "brand-accent-hover": "var(--color-brand-accent-hover)",
        "success-green": "var(--color-success-green)",
        "neutral-overlay": "var(--color-neutral-overlay)",
        surface: "var(--color-surface)",
        
        // Text colors
        content: "var(--color-content)",
        "content-muted": "var(--color-content-muted)",
        "content-secondary": "var(--color-content-secondary)",
        "link-blue": "var(--color-link-blue)",
        
        // Border colors
        divider: "var(--color-divider)",
      },
    },
  },
  plugins: [],
} satisfies Config;

