import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Bloomberg terminal inspired colors
        terminal: {
          bg: "#0a0a0a",
          panel: "#1a1a1a",
          border: "#2a2a2a",
          text: "#e0e0e0",
          muted: "#888888",
          accent: "#00d4aa",
          danger: "#ff4444",
          warning: "#ffaa00",
          success: "#00ff88",
        },
        market: {
          up: "#00ff88",
          down: "#ff4444",
          neutral: "#888888",
        }
      },
      fontFamily: {
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        glow: {
          "0%": { boxShadow: "0 0 5px #00d4aa" },
          "100%": { boxShadow: "0 0 20px #00d4aa, 0 0 30px #00d4aa" },
        }
      }
    },
  },
  plugins: [],
};
export default config;
