/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#101114',
                primary: '#1C1D20',
                secondary: '#4A4D57',
                accent: '#00FFC4',
                customText: '#F9F9F9',
            },
        },
    },
    plugins: [],
}