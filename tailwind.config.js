/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Horror mode palette - lighter for visibility
                dark: '#0f0f0f',            // Main app background (dark gray)
                'dark-elevated': '#1a1a1a', // Elevated surfaces (cards/sections) - lighter dark
                'dark-sidebar': '#0f0f0f',  // Sidebar background (dark gray)
                primary: '#dc2626',         // Blood red
                secondary: '#ef4444',       // Brighter red for accents
                accent: '#7f1d1d',          // Dark red for borders
            },
            animation: {
                'spin-slow': 'spin 8s linear infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glitch': 'glitch 0.3s infinite',
                'flicker': 'flicker 2s infinite',
                'shadow-pulse': 'shadow-pulse 3s ease-in-out infinite',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                nav: ['Orbitron', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
