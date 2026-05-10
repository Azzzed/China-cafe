import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#100805',
        'ink-light': '#1E1008',
        crimson: '#8C1C1C',
        'crimson-dark': '#5C0A0A',
        'crimson-light': '#B22222',
        gold: '#C8963E',
        'gold-light': '#E8B85C',
        'gold-pale': '#F0D9A0',
        cream: '#FDF6E9',
        'cream-dark': '#F5E9CC',
        charcoal: '#2C1810',
        muted: '#7A5C48',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        body: ['var(--font-lora)', 'Lora', 'Georgia', 'serif'],
        accent: ['var(--font-cinzel)', 'Cinzel', 'serif'],
      },
      boxShadow: {
        gold: '0 4px 24px rgba(200, 150, 62, 0.25)',
        'gold-lg': '0 8px 48px rgba(200, 150, 62, 0.35)',
        crimson: '0 4px 24px rgba(140, 28, 28, 0.4)',
        'crimson-lg': '0 8px 48px rgba(140, 28, 28, 0.5)',
        card: '0 2px 16px rgba(16, 8, 5, 0.3)',
        'card-hover': '0 8px 40px rgba(16, 8, 5, 0.5)',
      },
      backgroundImage: {
        'lattice': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%23C8963E' stroke-width='0.5' opacity='0.12'%3E%3Crect x='5' y='5' width='20' height='20'/%3E%3Crect x='35' y='5' width='20' height='20'/%3E%3Crect x='5' y='35' width='20' height='20'/%3E%3Crect x='35' y='35' width='20' height='20'/%3E%3Cline x1='15' y1='5' x2='15' y2='25'/%3E%3Cline x1='5' y1='15' x2='25' y2='15'/%3E%3Cline x1='45' y1='5' x2='45' y2='25'/%3E%3Cline x1='35' y1='15' x2='55' y2='15'/%3E%3Cline x1='15' y1='35' x2='15' y2='55'/%3E%3Cline x1='5' y1='45' x2='25' y2='45'/%3E%3Cline x1='45' y1='35' x2='45' y2='55'/%3E%3Cline x1='35' y1='45' x2='55' y2='45'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(to bottom, rgba(16,8,5,0.2) 0%, rgba(16,8,5,0.6) 60%, rgba(16,8,5,0.92) 100%)',
        'gold-gradient': 'linear-gradient(135deg, #C8963E 0%, #E8B85C 50%, #C8963E 100%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.8s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
}
export default config
