import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        body: ['"DM Sans"', 'sans-serif'],
        headline: ['"Playfair Display"', 'serif'],
        code: ['monospace'],
      },
      colors: {
        background: '#1a0c2d',
        foreground: '#fefefe',

        card: {
          DEFAULT: '#2e1a47',
          foreground: '#ffffff',
        },
        popover: {
          DEFAULT: '#3d1e5c',
          foreground: '#fefefe',
        },
        primary: {
          DEFAULT: '#a56eff',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#fbc2eb',
          foreground: '#2e1a47',
        },
        muted: {
          DEFAULT: '#4a326c',
          foreground: '#d1b3ff',
        },
        accent: {
          DEFAULT: '#dd6eff',
          foreground: '#fff0ff',
        },
        destructive: {
          DEFAULT: '#ff6b6b',
          foreground: '#ffffff',
        },
        border: '#5c3d7a',
        input: '#381b57',
        ring: '#c084fc',
        chart: {
          '1': '#d69eff',
          '2': '#ffc0cb',
          '3': '#b38bff',
          '4': '#8f6ed5',
          '5': '#ffc5f3',
        },
        sidebar: {
          DEFAULT: '#1e0f3c',
          foreground: '#ffffff',
          primary: '#6c3bd8',
          'primary-foreground': '#ffffff',
          accent: '#cba4f7',
          'accent-foreground': '#2e1a47',
          border: '#4f2b8b',
          ring: '#dcb7ff',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle at center, #fbc2eb, #a6c1ee, #1a0c2d)',
        'gradient-conic': 'conic-gradient(from 180deg, #fbc2eb, #a6c1ee)',
        'ai-radial': 'radial-gradient(circle at top left, hsl(270, 80%, 20%) 0%, hsl(258, 36%, 10%) 100%)',
      },
      borderRadius: {
        lg: '1rem',
        md: '0.5rem',
        sm: '0.25rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'gentle-bob': {
          '0%, 100%': { transform: 'translateY(-2%)' },
          '50%': { transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'gentle-bob': 'gentle-bob 3s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
