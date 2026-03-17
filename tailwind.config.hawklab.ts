import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
      },
      colors: {
        hawk: {
          blue:       '#185FA5',
          navy:       '#042C53',
          sky:        '#85B7EB',
          faint:      '#1A2F4A',
          amber:      '#EF9F27',
          'amber-lt': '#2A1E00',
          surface:    '#0D1117',
          card:       '#161B22',
          border:     '#21262D',
        },
      },
      backgroundImage: {
        'dot-grid':   'radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)',
        'hero-glow':  'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(24,95,165,0.35), transparent)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 60%)',
      },
      backgroundSize: { 'dot-28': '28px 28px' },
      animation: {
        'float':         'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'pulse-slow':    'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow':     'spin 20s linear infinite',
        'shimmer':       'shimmer 2s linear infinite',
        'glow':          'glow 3s ease-in-out infinite',
        'bounce-x':      'bounceX 1.5s ease-in-out infinite',
        'ping-slow':     'ping 2s cubic-bezier(0,0,0.2,1) infinite',
      },
      keyframes: {
        float:   { '0%,100%': { transform: 'translateY(0px)' },  '50%': { transform: 'translateY(-14px)' } },
        shimmer: { '0%':      { backgroundPosition: '-200% center' }, '100%': { backgroundPosition: '200% center' } },
        glow:    { '0%,100%': { boxShadow: '0 0 20px rgba(24,95,165,0.3)' }, '50%': { boxShadow: '0 0 50px rgba(24,95,165,0.7)' } },
        bounceX: { '0%,100%': { transform: 'translateX(0)' },    '50%': { transform: 'translateX(4px)' } },
      },
      boxShadow: {
        'glow-blue':  '0 0 40px rgba(24,95,165,0.4)',
        'glow-amber': '0 0 40px rgba(239,159,39,0.4)',
        'card':       '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 8px 40px rgba(24,95,165,0.25)',
      },
    },
  },
  // Note: @tailwindcss/typography is loaded via @plugin in globals.css (Tailwind v4 approach)
  plugins: [],
}

export default config
