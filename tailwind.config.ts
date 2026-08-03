import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d9ebff",
          200: "#b9dbff",
          300: "#88c2ff",
          400: "#52a2f6",
          500: "#2381e7",
          600: "#1567c6",
          700: "#12529d",
          800: "#15457d",
          900: "#173b67"
        },
        cyan: {
          50: "#ecfdff",
          100: "#cffafe",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490"
        },
        danger: "#f97316",
        canvas: "#f4f8fc",
        ink: "#10233f"
      },
      boxShadow: {
        soft: "0 20px 45px rgba(19, 61, 122, 0.08)",
        panel: "0 10px 30px rgba(17, 57, 107, 0.06)"
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "PingFang SC", "Microsoft YaHei", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
