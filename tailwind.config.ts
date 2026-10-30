import type { Config } from "tailwindcss";

// Carregado pelo Tailwind v4 via `@config` em app/globals.css.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F4F0E6",
        ink: "#000000",
        category: {
          science: "#00e5ff",
          history: "#ffde59",
          nature: "#00e676",
          pop: "#ff66c4",
          tech: "#ff9100",
        },
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      // Sombras duras neobrutalistas: sem blur, deslocamento sólido em preto.
      boxShadow: {
        "brutal-sm": "3px 3px 0px 0px rgba(0,0,0,1)",
        brutal: "6px 6px 0px 0px rgba(0,0,0,1)",
        "brutal-lg": "10px 10px 0px 0px rgba(0,0,0,1)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-2deg)" },
          "50%": { transform: "translateY(-12px) rotate(2deg)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
        // Conteúdo duplicado no marquee: deslocar -50% fecha o loop sem salto.
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        // O card "pinga" na tela: cai, passa do ponto e assenta.
        "drop-in": {
          "0%": { opacity: "0", transform: "translateY(-60px) rotate(-6deg)" },
          "60%": { opacity: "1", transform: "translateY(8px) rotate(1deg)" },
          "80%": { transform: "translateY(-3px) rotate(-0.5deg)" },
          "100%": { transform: "translateY(0) rotate(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.6)" },
          "70%": { opacity: "1", transform: "scale(1.08)" },
          "100%": { transform: "scale(1)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(6px, -14px) rotate(18deg)" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        "float-delayed": "float 4.6s ease-in-out 1.2s infinite",
        breathe: "breathe 3.2s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "drop-in": "drop-in 0.7s cubic-bezier(0.3, 1.4, 0.6, 1) both",
        "pop-in": "pop-in 0.5s ease-out 0.6s both",
        drift: "drift 9s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
      },
    },
  },
};

export default config;
