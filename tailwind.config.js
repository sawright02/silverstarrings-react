/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream:   { DEFAULT: '#F3EBD8', light: '#FAF7EF', dark: '#E8DCC4' },
        bark:    { DEFAULT: '#2A1810', light: '#5C3D2E', dark: '#1A0F09' },
        olive:   { DEFAULT: '#8B9A2A', light: '#A8B83E', dark: '#6B7820' },
        crimson: { DEFAULT: '#8B1C1C', light: '#B02828', dark: '#6B1414' },
        gold:    { DEFAULT: '#C4A35A', light: '#D4B87A' },
        'warm-white': '#F9F5EC',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body:    ['Jost', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeInUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%':   { opacity: '0', transform: 'translateY(-28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInLeft: {
          '0%':   { opacity: '0', transform: 'translateX(-28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInRight: {
          '0%':   { opacity: '0', transform: 'translateX(28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.88)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-14px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-8px) rotate(8deg)' },
        },
        spin: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.4' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0) rotate(0deg)' },
          '50%':      { opacity: '1', transform: 'scale(1) rotate(180deg)' },
        },
      },
      animation: {
        'fade-in-up':    'fadeInUp 0.7s ease-out forwards',
        'fade-in-down':  'fadeInDown 0.7s ease-out forwards',
        'fade-in-left':  'fadeInLeft 0.7s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.7s ease-out forwards',
        'scale-in':      'scaleIn 0.6s ease-out forwards',
        'float':         'float 4s ease-in-out infinite',
        'float-slow':    'floatSlow 6s ease-in-out infinite',
        'spin-slow':     'spin 18s linear infinite',
        'spin-slower':   'spin 28s linear infinite',
        'spin-reverse':  'spinReverse 22s linear infinite',
        'marquee':       'marquee 22s linear infinite',
        'shimmer':       'shimmer 4s linear infinite',
        'sparkle':       'sparkle 2.5s ease-in-out infinite',
        'pulse-slow':    'pulse 3s ease-in-out infinite',
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },
    },
  },
  plugins: [],
}
