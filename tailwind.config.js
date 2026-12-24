/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.tsx', './index.tsx', './components/**/*.tsx', './pages/**/*.tsx', './data/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Vazirmatn', 'Tahoma', 'sans-serif'] },
      colors: { paper: '#f7f6f1', line: '#e4e1d6', brand: '#065f46' },
    },
  },
  plugins: [],
};
