import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Background layers
        'bg-base':     '#07090F',
        'bg-elevated': '#0D1117',
        'bg-overlay':  '#151B23',
        'bg-surface':  '#1C2330',

        // Glassmorphism
        'glass-light':  'rgba(255, 255, 255, 0.04)',
        'glass-medium': 'rgba(255, 255, 255, 0.06)',
        'glass-heavy':  'rgba(255, 255, 255, 0.09)',
        'glass-border': 'rgba(255, 255, 255, 0.08)',

        // Text
        'text-primary':   '#FFFFFF',
        'text-secondary': 'rgba(255, 255, 255, 0.72)',
        'text-muted':     'rgba(255, 255, 255, 0.42)',
        'text-ghost':     'rgba(255, 255, 255, 0.24)',

        // Primary accent — electric cyan
        'accent':     '#00D4FF',
        'accent-50':  '#E0F9FF',
        'accent-100': '#B3F0FF',
        'accent-200': '#80E8FF',
        'accent-300': '#4DDDFF',
        'accent-400': '#26D4FF',
        'accent-500': '#00D4FF',
        'accent-600': '#00AACC',
        'accent-700': '#007F99',

        // Secondary accent — warm amber
        'warm':     '#FFB300',
        'warm-50':  '#FFF8E8',
        'warm-100': '#FFEAB8',
        'warm-200': '#FFDC88',
        'warm-300': '#FFCE58',
        'warm-400': '#FFC028',
        'warm-500': '#FFB300',

        // Status
        'success': '#22C55E',
        'warning': '#F59E0B',
        'error':   '#EF4444',
        'info':    '#3B82F6',

        // Legacy campus colors (kept for compatibility)
        'campus-white': '#FAFAFA',
        'campus-gray':  '#E5E5E5',
        'campus-dark':  '#1D1D1F',
        'campus-blue':  '#0066CC',
        'campus-amber': '#D4A574',
        'campus-cyan':  '#00D4FF',
        'campus-gold':  '#FFD60A',

        // Shadcn UI base colors (required for generated components)
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
      },

      fontFamily: {
        display: ["'Playfair Display'", 'Georgia', 'serif'],
        sans:    ["'Inter'", '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        mono:    ["'JetBrains Mono'", 'SF Mono', 'Fira Code', 'monospace'],
      },

      fontSize: {
        'xs':   '0.6875rem',  // 11px
        'sm':   '0.8125rem',  // 13px
        'base': '0.9375rem',  // 15px
        'lg':   '1.0625rem',  // 17px
        'xl':   '1.25rem',    // 20px
        '2xl':  '1.5rem',     // 24px
        '3xl':  '1.875rem',   // 30px
        '4xl':  '2.25rem',    // 36px
        '5xl':  '3rem',       // 48px
      },

      letterSpacing: {
        tighter: '-0.05em',
        tight:   '-0.025em',
        normal:  '0em',
        wide:    '0.025em',
        wider:   '0.05em',
        widest:  '0.1em',
        ultra:   '0.2em',
      },

      borderRadius: {
        'sm':   '0.375rem',   // 6px
        'md':   '0.625rem',   // 10px
        'lg':   '0.875rem',   // 14px
        'xl':   '1.25rem',    // 20px
        '2xl':  '1.75rem',    // 28px
        '3xl':  '2rem',
      },

      boxShadow: {
        'panel':   '0 0 40px rgba(0, 212, 255, 0.06), 0 24px 48px rgba(0, 0, 0, 0.5)',
        'hover':   '0 8px 24px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 212, 255, 0.1)',
        'glow':    '0 0 20px rgba(0, 212, 255, 0.4)',
        'glow-sm': '0 0 12px rgba(0, 212, 255, 0.3)',
        'glow-lg': '0 0 32px rgba(0, 212, 255, 0.5)',
      },

      backdropBlur: {
        'glass': '20px',
        'xl':    '24px',
        '2xl':   '40px',
      },

      animation: {
        'fade-in':    'fadeIn 0.35s ease-out',
        'slide-in':   'slideIn 0.35s ease-out',
        'slide-up':   'slideUp 0.35s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'spin-slow':  'spin 3s linear infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(60px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.95)' },
          '50%':       { opacity: '0.7', transform: 'scale(1.05)' },
        },
      },

      transitionTimingFunction: {
        'entrance': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'bounce':   'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth':   'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },

      transitionDuration: {
        'fast':   '120ms',
        'normal': '200ms',
        'slow':   '350ms',
      },
    },
  },
  plugins: [],
}

export default config
