import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F7EFE7",
          dark: "#EDE0D0",
          light: "#FAF5EF",
        },
        rustic: {
          DEFAULT: "#A9744F",
          dark: "#8B5E3C",
          light: "#C4956B",
          warm: "#D4A574",
        },
        charcoal: {
          DEFAULT: "#3A3A3A",
          light: "#5A5A5A",
          dark: "#1A1A1A",
        },
        parchment: "#F2E8D9",
        ink: "#2C2416",
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Lato", "system-ui", "sans-serif"],
        display: ["Playfair Display SC", "Georgia", "serif"],
        body: ["EB Garamond", "Georgia", "serif"],
      },
      backgroundImage: {
        "grain-light":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        rustic: "0 4px 24px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)",
        "rustic-lg": "0 8px 40px rgba(0,0,0,0.13), 0 2px 8px rgba(0,0,0,0.07)",
        "inner-soft": "inset 0 2px 8px rgba(0,0,0,0.07)",
        warm: "0 4px 20px rgba(169,116,79,0.18)",
      },
      letterSpacing: {
        widest: "0.25em",
        "ultra-wide": "0.35em",
      },
      borderRadius: {
        rustic: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
