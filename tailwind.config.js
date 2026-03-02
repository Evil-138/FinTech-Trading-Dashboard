/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'monospace'],
            },
            colors: {
                charcoal: {
                    950: '#080C10',
                    900: '#0C1117',
                    850: '#0F151C',
                    800: '#131A22',
                    750: '#172029',
                    700: '#1B2530',
                },
                slate: {
                    850: '#1E2A38',
                    750: '#243040',
                    650: '#2A3848',
                },
                'muted-blue': {
                    50: '#E8F0FA',
                    100: '#C5D8F5',
                    200: '#9DBDED',
                    300: '#74A2E4',
                    400: '#5088D8',
                    500: '#3B72C6',
                    600: '#2E5DAF',
                    700: '#244A95',
                    800: '#1A387A',
                    900: '#102860',
                },
                surface: {
                    DEFAULT: '#111827',
                    secondary: '#1F2937',
                    tertiary: '#374151',
                },
                'success': '#22C55E',
                'danger': '#EF4444',
                'warning': '#F59E0B',
            },
            borderRadius: {
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'glass': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
            },
            boxShadow: {
                'glass': '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.05)',
                'glow-blue': '0 0 20px rgba(59, 114, 198, 0.15)',
                'glow-green': '0 0 20px rgba(34, 197, 94, 0.15)',
                'glow-red': '0 0 20px rgba(239, 68, 68, 0.15)',
                'card': '0 1px 3px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.3)',
            },
            animation: {
                'skeleton': 'skeleton 1.5s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
                'pulse-slow': 'pulse 3s ease-in-out infinite',
                'gradient-x': 'gradient-x 8s ease infinite',
            },
            keyframes: {
                skeleton: {
                    '0%, 100%': { opacity: '0.4' },
                    '50%': { opacity: '0.8' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                'gradient-x': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },
    plugins: [],
};
