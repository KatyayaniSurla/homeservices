/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-blue-green': 'linear-gradient(135deg, #3B82F6 0%, #10B981 100%)',
        'gradient-blue-teal': 'linear-gradient(135deg, #2563EB 0%, #0D9488 100%)',
        'gradient-cyan-blue': 'linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)',
        'gradient-emerald-blue': 'linear-gradient(135deg, #059669 0%, #2563EB 100%)',
      },
      colors: {
        'gradient-start': '#3B82F6',
        'gradient-end': '#10B981',
      }
    },
  },
  plugins: [],
};
