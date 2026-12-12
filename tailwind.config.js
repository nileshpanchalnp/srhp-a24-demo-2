/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      /* Theme-aware colours: values live in src/index.css
         (:root / [data-theme="light"] = white A24-style paper, [data-theme="dark"] = black). */
      colors: {
        bg: token('bg'),
        bg2: token('bg2'),
        surface: token('surface'),
        line: token('line'),
        fg: token('fg'),
        muted: token('muted'),
        ink: '#000000',
        paper: '#FFFFFF',
      },
      fontFamily: {
        display: ['"Inter Tight"', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        sans: ['Inter', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: { site: '1680px' },
    },
  },
  plugins: [],
};
