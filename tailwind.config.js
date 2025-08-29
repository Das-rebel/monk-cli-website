/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/styles/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // Dark Slate Theme Color System (matching target)
      colors: {
        // Update primary to use cyan tones
        primary: {
          50: '#F0FDFF',
          100: '#CCFBFF',
          200: '#99F6FF',
          300: '#5EEBFF',
          400: '#22D3EE', // Primary cyan
          500: '#06B6D4', // Secondary cyan
          600: '#0891B2',
          700: '#0E7490',
          800: '#155E75',
          900: '#164E63',
          950: '#083344'
        },
        
        // Keep secondary as slate (for compatibility)
        secondary: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#020617'
        },
        
        // Developer-focused accent colors
        accent: {
          blue: '#3B82F6',
          green: '#10B981',
          yellow: '#F59E0B',
          red: '#EF4444',
          purple: '#8B5CF6',
          emerald: '#10B981',
          amber: '#F59E0B',
          rose: '#F43F5E',
          fuchsia: '#D946EF',
          indigo: '#6366F1',
          teal: '#14B8A6'
        },
        
        // Code syntax highlighting - updated for dark slate theme
        code: {
          bg: '#0F172A',
          text: '#F1F5F9',
          keyword: '#22D3EE',
          string: '#10B981',
          comment: '#64748B',
          function: '#F59E0B'
        }
      },
      
      // Typography Configuration
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
        display: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif']
      },
      
      // Background Gradients - updated for slate/cyan theme
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #22D3EE 0%, #06B6D4 100%)',
        'gradient-primary-reverse': 'linear-gradient(135deg, #06B6D4 0%, #22D3EE 100%)',
        'gradient-hero': 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)',
        'gradient-subtle': 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        'gradient-dark': 'linear-gradient(135deg, #020617 0%, #0F172A 100%)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      
      // Custom Box Shadows - updated for cyan theme
      boxShadow: {
        'cyan': '0 10px 15px -3px rgb(34 211 238 / 0.1), 0 4px 6px -4px rgb(34 211 238 / 0.1)',
        'cyan-lg': '0 20px 25px -5px rgb(34 211 238 / 0.1), 0 8px 10px -6px rgb(34 211 238 / 0.1)',
        'cyan-xl': '0 25px 50px -12px rgb(34 211 238 / 0.25)',
        'inner-cyan': 'inset 0 2px 4px 0 rgb(34 211 238 / 0.06)',
        // Keep orange for backwards compatibility
        'orange': '0 10px 15px -3px rgb(255 107 53 / 0.1), 0 4px 6px -4px rgb(255 107 53 / 0.1)',
        'orange-lg': '0 20px 25px -5px rgb(255 107 53 / 0.1), 0 8px 10px -6px rgb(255 107 53 / 0.1)',
        'orange-xl': '0 25px 50px -12px rgb(255 107 53 / 0.25)',
        'inner-orange': 'inset 0 2px 4px 0 rgb(255 107 53 / 0.06)',
      },
      
      // Custom Animations
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        bounceSoft: {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' }
        },
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' }
        },
        pulseCyan: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' }
        },
        blurIn: {
          '0%': { opacity: '0', filter: 'blur(10px)', transform: 'translateY(8px)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'translateY(0)' }
        },
        spin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' }
        }
      },
      
      animation: {
        'fade-in': 'fadeIn 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'bounce-soft': 'bounceSoft 1s ease-in-out',
        'gradient-shift': 'gradientShift 3s ease-in-out infinite',
        'pulse-cyan': 'pulseCyan 2s ease-in-out infinite',
        'blur-in': 'blurIn 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both',
        'spin': 'spin 1s linear infinite'
      },
      
      // Custom Spacing
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      
      // Custom Border Radius
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem'
      },
      
      // Custom Line Heights
      lineHeight: {
        'extra-tight': '1.1',
        'tight': '1.2',
        'snug': '1.3',
        'normal': '1.5',
        'relaxed': '1.6',
        'loose': '1.7'
      },
      
      // Custom Letter Spacing
      letterSpacing: {
        'tightest': '-0.075em',
        'tighter': '-0.05em',
        'tight': '-0.025em',
        'normal': '0',
        'wide': '0.025em',
        'wider': '0.05em',
        'widest': '0.1em'
      },
      
      // Custom Z-Index
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100'
      },
      
      // Performance Optimized Transforms
      transformOrigin: {
        'center-center': 'center center'
      },
      
      // Custom Backdrop Blur
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
        '3xl': '40px'
      },
      
      // Text gradient utilities
      textColor: {
        'gradient-primary': 'transparent'
      },
      backgroundClip: {
        'text': 'text'
      }
    },
  },
  plugins: [
    // Add custom plugins here as needed
  ],
  
  // Performance and build optimizations
  corePlugins: {
    preflight: true,
  },
  
  // Experimental features for better performance
  experimental: {
    optimizeUniversalDefaults: true,
  },
}