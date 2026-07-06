/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],

  theme: {
    extend: {
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },

      colors: {
        surface: {
          50:  '#ffffff',
          100: '#f8fafc',
          200: '#eef2ff',
          300: '#e2e8f0',
          400: '#cbd5e1',
          500: '#94a3b8',
          800: '#1e293b',
          900: '#0f172a',
        },

        primary: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
        },

        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },

      animation: {
        'ping-slow': 'ping 2s cubic-bezier(0,0,0.2,1) infinite',

        float: 'float 6s ease-in-out infinite',

        glow: 'glow 2s ease-in-out infinite alternate',
      },

      keyframes: {
        float: {
          '0%,100%': {
            transform: 'translateY(0)',
          },

          '50%': {
            transform: 'translateY(-6px)',
          },
        },

        glow: {
          from: {
            boxShadow: '0 0 0px rgba(34,211,238,0)',
          },

          to: {
            boxShadow: '0 0 25px rgba(34,211,238,0.35)',
          },
        },
      },

      backdropBlur: {
        xs: '2px',
      },

      boxShadow: {
        soft: '0 4px 20px rgba(15,23,42,0.06)',

        medium: '0 8px 30px rgba(15,23,42,0.08)',

        large: '0 12px 40px rgba(15,23,42,0.12)',

        glass: '0 8px 32px rgba(15,23,42,0.08)',

        'glass-hover':
          '0 12px 40px rgba(15,23,42,0.12)',
      },

      borderRadius: {
        '2xl': '1.25rem',
      },
    },
  },

  plugins: [],
}