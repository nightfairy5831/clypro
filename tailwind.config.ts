import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#E8EDF5",
          100: "#C5D0E8",
          200: "#9EB1D6",
          300: "#7792C4",
          400: "#5A7AB7",
          500: "#0F2B5B",
          600: "#0D2550",
          700: "#0A1D40",
          800: "#071530",
          900: "#040D20",
        },
        secondary: {
          50: "#E6F6FE",
          100: "#BAE6FD",
          200: "#7DD3FC",
          300: "#38BDF8",
          400: "#0EA5E9",
          500: "#0284C7",
          600: "#0369A1",
          700: "#075985",
          800: "#0C4A6E",
          900: "#083344",
        },
        accent: {
          50: "#F3EEFE",
          100: "#DDD6FE",
          200: "#C4B5FD",
          300: "#A78BFA",
          400: "#8B5CF6",
          500: "#7C3AED",
          600: "#6D28D9",
          700: "#5B21B6",
          800: "#4C1D95",
          900: "#3B0764",
        },
        dark: {
          700: "#1A1F2E",
          800: "#141824",
          900: "#0F1119",
        },
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #0F2B5B 0%, #0EA5E9 100%)",
        "gradient-accent": "linear-gradient(135deg, #7C3AED 0%, #0EA5E9 100%)",
        "gradient-dark": "linear-gradient(135deg, #0F2B5B 0%, #7C3AED 100%)",
        "gradient-hero": "linear-gradient(135deg, #0F2B5B 0%, #1a3a6b 50%, #7C3AED 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
