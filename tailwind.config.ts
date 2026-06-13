import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0b1220', 900: '#111827', 700: '#374151', 500: '#6b7280', 300: '#d1d5db' },
        sea: { 50: '#eff8ff', 100: '#dbefff', 300: '#7cc4fb', 500: '#1f86d6', 600: '#0c6cb5', 700: '#0a548a' },
        sand: { 50: '#fbf7f0', 100: '#f3ead8' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,.06), 0 4px 12px rgba(16,24,40,.05)',
        pop: '0 10px 30px rgba(16,24,40,.12)',
      },
    },
  },
  plugins: [],
};
export default config;
