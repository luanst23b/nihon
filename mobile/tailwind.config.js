const { hairlineWidth } = require('nativewind/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        washi: {
          DEFAULT: '#FAF8F4',
          dark: '#141618',
          paper: '#FFFFFF',
          sand: '#F4EFE6',
          example: '#F7F4EE',
        },
        sumi: {
          DEFAULT: '#1C1917',
          muted: '#6B655E',
          cream: '#F4EFE6',
        },
        matcha: {
          DEFAULT: '#1F5E4B',
          bright: '#3BB28B',
          soft: '#E8F2EE',
          formula: '#EFF6F3',
          chat: '#EDF5F1',
        },
        hanko: {
          DEFAULT: '#C83E37',
          bright: '#EA5E56',
          soft: '#FDF2F1',
        },
        gold: {
          DEFAULT: '#9E6C19',
          bright: '#E5B95C',
          soft: '#FDF3DB',
        },
      },
      fontFamily: {
        sans: ['BeVietnamPro_400Regular'],
        'sans-medium': ['BeVietnamPro_500Medium'],
        'sans-semibold': ['BeVietnamPro_600SemiBold'],
        'sans-bold': ['BeVietnamPro_700Bold'],
        jp: ['NotoSansJP_400Regular'],
        'jp-medium': ['NotoSansJP_500Medium'],
        'jp-bold': ['NotoSansJP_700Bold'],
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      borderRadius: {
        lg: '16px',
        xl: '18px',
        '2xl': '20px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
