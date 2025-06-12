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
        body: ['"Alegreya"', 'serif'], // Updated
        headline: ['"Belleza"', 'serif'], // Updated
        code: ['monospace'],
      },
      colors: {
        // Light Theme Colors (matching globals.css :root)
        background: 'hsl(var(--background))', // hsl(30 60% 98%)
        foreground: 'hsl(var(--foreground))', // hsl(220 15% 35%)
        card: {
          DEFAULT: 'hsl(var(--card))', // hsl(30 50% 100%)
          foreground: 'hsl(var(--card-foreground))', // hsl(220 15% 30%)
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))', // hsl(30 50% 100%)
          foreground: 'hsl(var(--popover-foreground))', // hsl(220 15% 30%)
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))', // hsl(200 80% 60%)
          foreground: 'hsl(var(--primary-foreground))', // hsl(0 0% 100%)
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))', // hsl(30 90% 88%)
          foreground: 'hsl(var(--secondary-foreground))', // hsl(30 80% 30%)
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))', // hsl(30 40% 94%)
          foreground: 'hsl(var(--muted-foreground))', // hsl(220 10% 55%)
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))', // hsl(35 95% 70%)
          foreground: 'hsl(var(--accent-foreground))', // hsl(0 0% 100%)
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))', // hsl(0 75% 60%)
          foreground: 'hsl(var(--destructive-foreground))', // hsl(0 0% 100%)
        },
        border: 'hsl(var(--border))', // hsl(30 30% 88%)
        input: 'hsl(var(--input))', // hsl(30 30% 92%)
        ring: 'hsl(var(--ring))', // hsl(200 80% 60%)
        
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))',
        },
      },
      backgroundImage: {
        // Gradients are now controlled by CSS variables in globals.css
      },
      borderRadius: {
        lg: 'var(--radius)', // from globals.css
        md: 'calc(var(--radius) - 0.25rem)',
        sm: 'calc(var(--radius) - 0.5rem)',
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
          '50%': { transform: 'translateY(-5px)' }, // Made float a bit more pronounced
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'gentle-bob': 'gentle-bob 3s ease-in-out infinite',
        float: 'float 3.5s ease-in-out infinite', // Slightly adjusted duration
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
