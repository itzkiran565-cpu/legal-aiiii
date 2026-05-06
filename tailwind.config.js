/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#eefdf6',
          100: '#d5fae9',
          200: '#aef4d5',
          300: '#75eabb',
          400: '#3cd79b',
          500: '#19bb7d',
          600: '#0b9861',
          700: '#07794f',
          800: '#085f40',
          900: '#084e36',
        },
        offwhite: {
          50: '#faf9f6',
          100: '#f2efea',
          200: '#e9e4dc',
          300: '#dad0c4',
        },
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        dark: {
          900: '#0a0a0f',
          800: '#0f0e1a',
          700: '#14132a',
          600: '#1a1836',
          500: '#211f42',
          400: '#2d2b55',
        },
        cyan: {
          400: '#22d3ee',
          500: '#06b6d4',
        },
        gold: {
          400: '#fbbf24',
          500: '#f59e0b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
        'spin-slow': 'spin 8s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
        glow: {
          '0%': { 'box-shadow': '0 0 20px rgba(99, 102, 241, 0.3)' },
          '100%': { 'box-shadow': '0 0 40px rgba(99, 102, 241, 0.8)' },
        },
        shimmer: {
          '0%': { 'background-position': '-200% 0' },
          '100%': { 'background-position': '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(270,100%,60%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(220,100%,60%,0.2) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(340,100%,60%,0.15) 0px, transparent 50%)',
      },
    },
  },
  plugins: [],
};
