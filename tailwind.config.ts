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
        sand: {
          50: "#FBF8F4",
          100: "#F4EEE6",
          200: "#E8DFD4",
          300: "#D9C9B8",
          400: "#C4A990",
        },
        nude: {
          DEFAULT: "#C9B4A0",
          deep: "#A8907C",
          blush: "#E5CABB",
        },
        ink: {
          DEFAULT: "#2A2420",
          soft: "#5C534C",
          muted: "#8A8078",
        },
        rose: {
          metal: "#B88972",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "sand-wash":
          "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(229,202,187,0.55), transparent 55%), linear-gradient(180deg, #FBF8F4 0%, #F4EEE6 45%, #E8DFD4 100%)",
        "nude-glow":
          "radial-gradient(ellipse 70% 50% at 80% 20%, rgba(184,137,114,0.18), transparent 50%), linear-gradient(165deg, #F4EEE6 0%, #E8DFD4 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
