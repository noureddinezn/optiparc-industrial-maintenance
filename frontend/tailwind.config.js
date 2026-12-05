/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ══════════════════════════════════════════
           COULEUR PRINCIPALE OCP — Vert OCP officiel
           Base: #00853f  —  HSL(147, 100%, 26%)
           ══════════════════════════════════════════ */
        primary: {
          50:  '#edfaf2',
          100: '#d4f4e2',
          200: '#ace8c8',
          300: '#75d5a6',
          400: '#3dba7e',
          500: '#18a063',
          600: '#00853f',   /* ← OCP Green officiel */
          700: '#006b32',
          800: '#005529',
          900: '#004520',
          950: '#002210',
        },

        /* ══════════════════════════════════════════
           NEUTRALS — Slate teintés vert froid
           ══════════════════════════════════════════ */
        neutral: {
          50:  '#f4f7f5',
          100: '#e8f0eb',
          200: '#d1e0d6',
          300: '#a8c4b3',
          400: '#78a38a',
          500: '#537d65',
          600: '#3e6350',
          700: '#2e4e3d',
          800: '#1e3329',
          900: '#111f18',
          950: '#080f0c',
        },

        /* ══════════════════════════════════════════
           DANGER — Rouge désaturé pour cohérence
           ══════════════════════════════════════════ */
        danger: {
          50:  '#fef2f2',
          100: '#fde3e3',
          200: '#fbcbcb',
          300: '#f7a3a3',
          400: '#f06b6b',
          500: '#e44040',
          600: '#d02020',
          700: '#ae1a1a',
          800: '#8f1919',
          900: '#761b1b',
          950: '#400909',
        },

        /* ══════════════════════════════════════════
           WARNING — Ambre/Or harmonisé avec le vert
           ══════════════════════════════════════════ */
        warning: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },

        /* ══════════════════════════════════════════
           INFO — Bleu-vert (teal) complémentaire
           ══════════════════════════════════════════ */
        info: {
          50:  '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        },

        /* ══════════════════════════════════════════
           SURFACE — Fonds de page et cartes
           ══════════════════════════════════════════ */
        surface: {
          page:   '#f4f7f5',
          card:   '#ffffff',
          border: '#dce8e1',
          muted:  '#e8f0eb',
        },

        /* ══════════════════════════════════════════
           LEGACY — Garde la compatibilité ocp.*
           ══════════════════════════════════════════ */
        ocp: {
          green: '#00853f',
          dark:  '#005529',
          light: '#edfaf2',
        },
      },

      /* ══════════════════════════════════════════
         FONT FAMILY
         ══════════════════════════════════════════ */
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },

      /* ══════════════════════════════════════════
         BOX SHADOW — Ombres teintées vert OCP
         ══════════════════════════════════════════ */
      boxShadow: {
        'primary-sm': '0 1px 3px 0 rgba(0, 133, 63, 0.15)',
        'primary-md': '0 4px 16px -2px rgba(0, 133, 63, 0.20)',
        'primary-lg': '0 8px 32px -4px rgba(0, 133, 63, 0.25)',
        'primary-xl': '0 16px 48px -8px rgba(0, 133, 63, 0.30)',
        'card':        '0 2px 12px 0 rgba(0, 0, 0, 0.06)',
        'card-hover':  '0 8px 24px 0 rgba(0, 0, 0, 0.10)',
      },

      /* ══════════════════════════════════════════
         BORDER RADIUS
         ══════════════════════════════════════════ */
      borderRadius: {
        'xl':  '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },

      /* ══════════════════════════════════════════
         ANIMATIONS
         ══════════════════════════════════════════ */
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { opacity: '0', transform: 'translateX(-12px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.96)' },
          to:   { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in':  'fade-in 0.3s ease-out forwards',
        'slide-in': 'slide-in 0.3s ease-out forwards',
        'scale-in': 'scale-in 0.2s ease-out forwards',
      },
    },
  },
  plugins: [],
}
