import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { cream: "#F6F1E7", ink: "#1B1B3A", paper: "#FFFDF8" },
    fontFamily: { sans: ["var(--font-ar)", "system-ui", "sans-serif"] },
  } },
} satisfies Config;
