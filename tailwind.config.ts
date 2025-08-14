import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mainBackgroundColor: '#f9f8ff',
        kanbanBoardBackgroundColor: '#ebedfb',
      },
      fontSize: {
        'black-32': ['32px', { fontWeight: 900 }],
        'bold-35': ['35px', { fontWeight: 700 }],
        'bold-28': ['28px', { fontWeight: 700 }],
        'bold-24': ['24px', { fontWeight: 700 }],
        'bold-22': ['22px', { fontWeight: 700 }],
        'bold-20': ['20px', { fontWeight: 700 }],
        'bold-18': ['18px', { fontWeight: 700 }],
        'bold-16': ['16px', { fontWeight: 700 }],
        'semiBold-20': ['20px', { fontWeight: 600 }],
        'semiBold-18': ['18px', { fontWeight: 600 }],
        'semiBold-16': ['16px', { fontWeight: 600 }],
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'fade-in-top': {
          '0%': {
            transform: 'translateY(-50px)',
            opacity: '0',
          },
          '100%': {
            transform: 'translateY(0)',
            opacity: '1',
          },
        },
        'puff-in-center': {
          '0%': {
            transform: 'scale(2)',
            filter: 'blur(4px)',
            opacity: '0',
          },
          '100%': {
            transform: 'scale(1)',
            filter: 'blur(0px)',
            opacity: '1',
          },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;',
        'fade-in-1s': 'fade-in 01s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;',
        'fade-in-top': 'fade-in-top 0.6s cubic-bezier(0.390, 0.575, 0.565, 1.000) both;',
        'fade-out': 'fade-out 0.6s ease-in',
        'fade-out-fast': 'fade-out 0.2s ease-in',
        'puff-in-center': 'puff-in-center 0.7s cubic-bezier(0.470, 0.000, 0.745, 0.715) both',
      },
    },
  },
  plugins: [],
} satisfies Config;
