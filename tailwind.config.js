/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#ffffff",
                foreground: "#0f172a", // Slate 900
                primary: {
                    DEFAULT: "#0f172a", // Slate 900
                    foreground: "#ffffff",
                },
                secondary: {
                    DEFAULT: "#f1f5f9", // Slate 100
                    foreground: "#0f172a",
                },
                muted: {
                    DEFAULT: "#64748b", // Slate 500
                    foreground: "#94a3b8", // Slate 400
                },
                accent: {
                    DEFAULT: "#0f172a", // Slate 900
                    foreground: "#ffffff",
                },
                card: {
                    DEFAULT: "#ffffff",
                    foreground: "#0f172a",
                },
            },
            fontFamily: {
                sans: ["Inter", "sans-serif"],
                heading: ["Inter", "sans-serif"], // Unified font for clean look
            },
        },
    },
    plugins: [],
}
