/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        paper: {
          DEFAULT: '#f7f6f0',
          deep: '#eeeee7',
          warm: '#f0eee6',
        },
        ivory: '#fffefa',
        ink: {
          DEFAULT: '#1f2620',
          soft: '#3f4740',
        },
        sage: {
          DEFAULT: '#718477',
          dark: '#35483b',
          deep: '#28372e',
          mid: '#4f6657',
          soft: '#e7ebe3',
          muted: '#c3d0c2',
        },
        line: '#dedfd6',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
          silver: '#E4E4E7',
          steel: '#94A3B8',
          slate: '#64748B',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Iowan Old Style"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.25rem' }],
      },
      borderRadius: {
        DEFAULT: 'var(--radius)',
        sm: 'calc(var(--radius) - 2px)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) + 2px)',
        xl: 'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 8px)',
        '3xl': 'calc(var(--radius) + 14px)',
      },
      boxShadow: {
        editorial: '0 22px 50px -24px rgba(31, 38, 32, 0.16), 0 4px 14px -4px rgba(31, 38, 32, 0.06)',
        'card-soft': '0 10px 30px -18px rgba(31, 38, 32, 0.12), 0 1px 3px rgba(31, 38, 32, 0.04)',
        'card-hover': '0 20px 40px -20px rgba(40, 55, 46, 0.18), 0 4px 12px -4px rgba(31, 38, 32, 0.06)',
      },
      letterSpacing: {
        widest: '0.2em',
        tightest: '-0.035em',
      },
    },
  },
  plugins: [],
};
