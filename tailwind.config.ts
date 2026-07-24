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
          50: "#FDF9F5",
          100: "#F7F0E8",
          200: "#EFE4D8",
          300: "#E2D2C2",
          400: "#D0BBA7",
          500: "#BFA48D",
        },
        nude: {
          50: "#FBF6F2",
          100: "#F5EBE3",
          200: "#ECDDCF",
          300: "#E0C9B5",
          400: "#D2B39B",
          DEFAULT: "#C4A088",
          500: "#C4A088",
          600: "#B08B72",
          700: "#96745C",
          800: "#7A5E4A",
          900: "#5C4738",
          blush: "#E8C9BA",
          peach: "#E5C4B0",
          rose: "#D9B0A0",
          cocoa: "#A67C68",
          deep: "#8B6554",
        },
        ink: {
          DEFAULT: "#3D322C",
          soft: "#6B5C52",
          muted: "#9A897C",
        },
        rose: {
          metal: "#C49880",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "sand-wash":
          "radial-gradient(ellipse 90% 55% at 20% 0%, rgba(232,201,186,0.65), transparent 50%), radial-gradient(ellipse 70% 50% at 90% 30%, rgba(212,179,155,0.4), transparent 45%), linear-gradient(180deg, #FDF9F5 0%, #F5EBE3 40%, #ECDDCF 100%)",
        "nude-glow":
          "radial-gradient(ellipse 80% 55% at 10% 20%, rgba(229,196,176,0.55), transparent 50%), radial-gradient(ellipse 60% 45% at 90% 80%, rgba(166,124,104,0.2), transparent 45%), linear-gradient(165deg, #F5EBE3 0%, #E0C9B5 55%, #D2B39B 100%)",
        "nude-silk":
          "linear-gradient(135deg, #FBF6F2 0%, #E8C9BA 35%, #C4A088 70%, #96745C 100%)",
        "nude-dusk":
          "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(232,201,186,0.35), transparent 55%), linear-gradient(180deg, #96745C 0%, #7A5E4A 45%, #5C4738 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
