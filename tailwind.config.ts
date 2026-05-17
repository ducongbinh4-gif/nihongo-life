import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./lib/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0B5DB8",
          navy: "#073F7D",
          orange: "#FF8A00",
          soft: "#EAF4FF"
        }
      },
      boxShadow: {
        soft: "0 18px 45px rgba(7,63,125,.12)"
      },
      borderRadius: {
        "3xl": "1.75rem"
      }
    }
  },
  plugins: []
};
export default config;
