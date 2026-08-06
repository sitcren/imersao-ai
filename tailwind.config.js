/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                inter: ['Inter', 'sans-serif'],
                bebas: ['"Bebas Neue"', 'cursive'],
            },
            keyframes: {
                fadeInUp: {
                    'from': {
                        opacity: '0',
                        transform: 'translateY(30px)'
                    },
                    'to': {
                        opacity: '1',
                        transform: 'translateY(0)'
                    }
                },
                float: {
                    '0%, 100%': {
                        transform: 'translateY(0)'
                    },
                    '50%': {
                        transform: 'translateY(-10px)'
                    }
                }
            },
            animation: {
                'fade-in-up': 'fadeInUp 0.6s ease forwards',
                'float': 'float 6s ease-in-out infinite',
            },
            colors: {
                'primary-1': '#b966e7',
                'primary-2': '#2f57ef',
            }
        },
    },
    plugins: [],
}