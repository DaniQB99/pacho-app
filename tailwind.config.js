/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pacho: {
          bg: '#080b0a',
          surface: '#111614',
          card: '#161c1a',
          border: '#232d29',
          green: '#00DF89',
          greenBright: '#00ff95',
          greenDark: '#059669',
          // Verde para texto e iconos sobre fondo claro (contraste AA); en oscuro se usa green
          greenInk: '#047857',
          gold: '#d4af37',
          leather: '#7c4d2b',
          expense: '#ef4444',
          income: '#10b981',
          transfer: '#3b82f6',
          account: '#f59e0b',
          // Móvil de la demo: variables de la app de Pacho tal cual (src/index.css › .pacho-phone,
          // copiadas de pacho/src/styles/base/01-variables.css). Sin modificador de opacidad:
          // cada transparencia es la del token de la app.
          phone: {
            bezel: 'var(--phone-bezel)',
            appBase: 'var(--app-base)',
            appGlowColor: 'var(--app-glow-color)',
            bgPrimary: 'var(--bg-primary)',
            bgSecondary: 'var(--bg-secondary)',
            bgTertiary: 'var(--bg-tertiary)',
            bgCard: 'var(--bg-card)',
            bgCardHover: 'var(--bg-card-hover)',
            bgCardBrand: 'var(--bg-card-brand)',
            bgGlass: 'var(--bg-glass)',
            bgGlassHover: 'var(--bg-glass-hover)',
            bgInput: 'var(--bg-input)',
            textPrimary: 'var(--text-primary)',
            textSecondary: 'var(--text-secondary)',
            textTertiary: 'var(--text-tertiary)',
            textAccent: 'var(--text-accent)',
            accent: 'var(--accent-primary)',
            accentHover: 'var(--accent-primary-hover)',
            accentGlow: 'var(--accent-primary-glow)',
            accentSecondary: 'var(--accent-secondary)',
            onAccent: 'var(--on-accent)',
            border: 'var(--border)',
            borderHover: 'var(--border-hover)',
            borderAccent: 'var(--border-accent)',
            edgeBrand: 'var(--edge-brand)',
            success: 'var(--success)',
            successBg: 'var(--success-bg)',
            warning: 'var(--warning)',
            warningBg: 'var(--warning-bg)',
            danger: 'var(--danger)',
            dangerBg: 'var(--danger-bg)',
            info: 'var(--info)',
            infoBg: 'var(--info-bg)',
            glassBorder: 'var(--glass-border)',
            glassHighlight: 'var(--glass-highlight)',
            glassFill: 'var(--glass-fill)',
            glassFillHover: 'var(--glass-fill-hover)',
            glassFillPressed: 'var(--glass-fill-pressed)',
            navBubbleBg: 'var(--nav-bubble-bg)',
            segmentedTrackBg: 'var(--segmented-track-bg)',
            segmentedPillBg: 'var(--segmented-pill-bg)',
          }
        }
      },
      boxShadow: {
        'phone-sm': 'var(--shadow-sm)',
        'phone-md': 'var(--shadow-md)',
        'phone-lg': 'var(--shadow-lg)',
        'phone-glass': 'var(--glass-shadow)',
        'phone-nav': 'var(--nav-glass-shadow)',
      },
      backgroundImage: {
        'phone-accent-gradient': 'var(--accent-gradient)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        }
      }
    },
  },
  plugins: [],
}
