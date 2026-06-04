/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light:   '#E8C97A',
          dark:    '#8B6914',
        },
        parchment: {
          DEFAULT: '#F5EDD8',
          dark:    '#E8D9B5',
        },
        deep: {
          DEFAULT: '#1A1008',
          2:       '#2C1A08',
          3:       '#3D2810',
        },
        crimson: {
          DEFAULT: '#8B1A1A',
          light:   '#B52020',
        },
        sacred: {
          teal:  '#1D9E75',
          blue:  '#185FA5',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        lora:   ['Lora', 'serif'],
        sans:   ['Inter', 'sans-serif'],
      },
      borderRadius: {
        xl2: '1rem',
        xl3: '1.25rem',
        xl4: '1.5rem',
      },
      boxShadow: {
        gold: '0 4px 24px rgba(201,168,76,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.08)',
      },
      animation: {
        'pulse-gold': 'pulse-gold 2s infinite',
        'slide-in':   'slide-in 0.3s ease',
        'fade-in':    'fade-in 0.4s ease',
      },
      keyframes: {
        'pulse-gold': {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.4)' },
          '50%':     { boxShadow: '0 0 0 8px rgba(201,168,76,0)' },
        },
        'slide-in': {
          from: { transform: 'translateX(-10px)', opacity: '0' },
          to:   { transform: 'translateX(0)',     opacity: '1' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
