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
        neo: {
          bg: "#F5F0EB",
          surface: "#FFFFFF",
          primary: "#7C3AED",
          secondary: "#10B981",
          accent: "#F59E0B",
          danger: "#EF4444",
          border: "#000000",
          text: "#111827",
          muted: "#6B7280",
          pink: "#EC4899",
          blue: "#3B82F6",
          cyan: "#06B6D4",
        },
      },
      boxShadow: {
        neo: "4px 4px 0px 0px #000000",
        "neo-sm": "2px 2px 0px 0px #000000",
        "neo-lg": "6px 6px 0px 0px #000000",
        "neo-hover": "6px 6px 0px 0px #000000",
        "neo-active": "1px 1px 0px 0px #000000",
      },
      fontFamily: {
        heading: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      borderWidth: {
        "3": "3px",
      },
    },
  },
  plugins: [],
};

export default config;
