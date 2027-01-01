import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        purpleDeep: 'var(--purple-deep)',
        card: 'var(--card)',
        line: 'var(--line)',
        text: 'var(--text)',
        muted: 'var(--muted)',
        brand: {
          DEFAULT: 'var(--brand)',
          bright: 'var(--brand-bright)',
          soft: 'var(--brand-soft)',
        },
      },
      fontFamily: {
        heading: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        chip: '10px',
        btn: '12px',
      },
      boxShadow: {
        cinematic: '0 24px 64px -20px rgba(124, 58, 237, 0.34)',
      },
      maxWidth: {
        container: '1200px',
      },
    },
  },
  plugins: [],
};

export default config;
