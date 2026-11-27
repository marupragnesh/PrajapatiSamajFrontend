/** @type {import('tailwindcss').Config} */
export default {
  // Enable class-based dark mode (toggled via className on <html>)
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          light: 'rgb(var(--color-primary-light) / <alpha-value>)',
        },
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        card: {
          DEFAULT: 'rgb(var(--color-card) / <alpha-value>)',
          dark: 'rgb(var(--color-card) / <alpha-value>)',
        },
        background: {
          DEFAULT: 'rgb(var(--color-bg) / <alpha-value>)',
          light: 'rgb(var(--color-bg) / <alpha-value>)',
          dark: 'rgb(var(--color-bg) / <alpha-value>)',
        },
        border: {
          DEFAULT: 'rgb(var(--color-border) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
        },
        success: '#2D6A4F',
        error: '#C62828',
      },
    },
  },
  plugins: [],
};
