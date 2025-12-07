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
                primary: {
                    DEFAULT: "#f97316",
                    light: "#fb923c",
                    dark: "#ea580c",
                },
                secondary: {
                    DEFAULT: "#facc15",
                    light: "#fde047",
                },
                background: "#050505",
                surface: {
                    DEFAULT: "#0a0a0a",
                    elevated: "#121212",
                },
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
            },
            animation: {
                "float": "float 3s ease-in-out infinite",
                "pulse-glow": "pulse-glow 2s ease-in-out infinite",
                "marquee": "marquee 30s linear infinite",
                "fade-in-up": "fade-in-up 0.6s ease-out forwards",
                "scale-in": "scale-in 0.5s ease-out forwards",
                "shimmer": "shimmer 2s infinite",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                "pulse-glow": {
                    "0%, 100%": { boxShadow: "0 0 20px rgba(249, 115, 22, 0.4)" },
                    "50%": { boxShadow: "0 0 40px rgba(249, 115, 22, 0.6)" },
                },
                marquee: {
                    "0%": { transform: "translateX(0)" },
                    "100%": { transform: "translateX(-50%)" },
                },
                "fade-in-up": {
                    from: { opacity: "0", transform: "translateY(20px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                "scale-in": {
                    from: { opacity: "0", transform: "scale(0.9)" },
                    to: { opacity: "1", transform: "scale(1)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% 0" },
                    "100%": { backgroundPosition: "200% 0" },
                },
            },
            boxShadow: {
                "glow": "0 0 40px rgba(249, 115, 22, 0.4)",
                "glow-strong": "0 0 60px rgba(249, 115, 22, 0.6), 0 0 100px rgba(249, 115, 22, 0.3)",
            },
        },
    },
    plugins: [],
};

export default config;
