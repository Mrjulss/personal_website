import type { Config } from "tailwindcss";

export default {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { ink: "#1c2126", muted: "#5a646d", rule: "#dde1e4" },
      fontFamily: { sans: ["var(--font-text)", "Helvetica", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
