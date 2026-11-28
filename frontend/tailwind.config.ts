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
        navy: {
          950: "#060A12",
          900: "#0A0F1D",
          850: "#0F172A",
          800: "#131D33",
          700: "#1E293B",
          600: "#334155",
        },
        cyan: {
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        emerald: {
          400: "#34D399",
          500: "#10B981",
        },
        purple: {
          400: "#C084FC",
          500: "#A855F7",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
