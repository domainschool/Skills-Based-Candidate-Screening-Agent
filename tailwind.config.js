/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        linen: '#F3EFEA',
        'linen-hover': '#EFEAE2',
        hairline: '#EAE4DC',
        charcoal: '#2C2825',
        umber: '#5E564F',
        taupe: '#8C8278',
        sage: {
          DEFAULT: '#5C7457',
          hover: '#4E644A',
          bg: '#E6ECE4',
          ink: '#3F543B',
        },
        terracotta: {
          DEFAULT: '#C96A4B',
          hover: '#B75C3E',
          bg: '#F7E7DF',
          ink: '#9E4B30',
        },
        clay: {
          bg: '#F6E2E0',
          ink: '#A33D36',
        },
        slateinfo: {
          bg: '#E6ECF0',
          ink: '#425A6B',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        display: ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '600' }],
        h1: ['2rem', { lineHeight: '1.2', fontWeight: '600' }],
        h2: ['1.375rem', { lineHeight: '1.28', fontWeight: '600' }],
        h3: ['1.0625rem', { lineHeight: '1.35', fontWeight: '600' }],
        body: ['0.875rem', { lineHeight: '1.65', fontWeight: '400' }],
        caption: ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.03em', fontWeight: '500' }],
      },
      boxShadow: {
        editorial: '0 10px 30px -8px rgba(44, 40, 37, 0.06)',
        'editorial-hover': '0 14px 36px -8px rgba(44, 40, 37, 0.10)',
        'pill-sage': '0 6px 18px -4px rgba(92, 116, 87, 0.30)',
        'pill-terracotta': '0 6px 18px -4px rgba(201, 106, 75, 0.30)',
        'nav-pill': '0 4px 14px -4px rgba(44, 40, 37, 0.08)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};

