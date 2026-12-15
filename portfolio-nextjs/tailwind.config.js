/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-figtree)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-figtree)', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        orange: {
          DEFAULT: '#FD9800',
          accent: '#FD9800',
        },
        purple: {
          DEFAULT: '#5E1480',
          deep: '#5E1480',
          violet: '#7B2CBF',
        },
        graphite: {
          DEFAULT: '#171719',
          2: '#222225',
        },
        paper: '#F6F5F1',
        stone: '#E9E6DF',
        ink: {
          DEFAULT: '#1B1B1D',
          soft: '#55534F',
        },
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(.16, 1, .3, 1)',
      },
    },
  },
  plugins: [],
};
