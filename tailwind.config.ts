import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1A1A1A',
        'ink-muted': '#6B7280',
        paper: '#FAFAF9',
        'paper-warm': '#F5F0EB',
        surface: '#FFFFFF',
        accent: '#1A1A1A',
        'accent-blue': '#2563EB',
        'accent-emerald': '#059669',
        'accent-orange': '#EA580C',
        line: '#E5E5E5',
        'line-soft': '#F0F0F0',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        lift: '0 20px 50px -20px rgba(0, 0, 0, 0.12)',
        soft: '0 8px 30px -15px rgba(0, 0, 0, 0.1)',
        card: '0 1px 3px rgba(0,0,0,0.04), 0 6px 24px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 40px -12px rgba(0,0,0,0.12)',
        subtle: '0 1px 2px rgba(0,0,0,0.04)',
      },
      backgroundImage: {
        'grid-dot':
          'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 10s ease-in-out infinite',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
