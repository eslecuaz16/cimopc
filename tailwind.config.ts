import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B2B4B',
          deep: '#12213A',
          light: '#2a3f6e',
        },
        gold: {
          DEFAULT: '#B8963E',
          light: '#d4b060',
          pale: '#f7f5f0',
        },
        cream: '#f7f5f0',
      },
      fontFamily: {
        display: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        eyebrow: ['0.625rem', { letterSpacing: '0.25em', lineHeight: '1' }],
      },
    },
  },
} satisfies Config;
