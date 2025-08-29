/**
 * Animation Constants & Configuration
 * TreeQuest Animation Track - Performance-optimized settings
 */

// Performance-first animation configuration
export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.8,
    hero: 1.2
  },
  
  easing: {
    natural: [0.22, 1, 0.36, 1] as const,
    spring: { type: 'spring', stiffness: 400, damping: 25 } as const,
    smooth: 'easeOut' as const,
    bounce: { type: 'spring', stiffness: 500, damping: 30 } as const
  },
  
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
    hero: 0.2
  },
  
  distance: {
    small: 20,
    medium: 40,
    large: 60,
    hero: 80
  }
} as const;

// Viewport configuration for scroll triggers
export const VIEWPORT_CONFIG = {
  default: {
    once: true,
    margin: '-50px 0px'
  },
  
  eager: {
    once: true,
    margin: '-20px 0px'
  },
  
  lazy: {
    once: true,
    margin: '-100px 0px'
  }
} as const;

// Performance optimization settings
export const PERFORMANCE_CONFIG = {
  // GPU acceleration classes
  gpuAcceleration: 'transform-gpu will-change-transform backface-visibility-hidden',
  
  // Containment for performance
  containment: 'contain-layout contain-style contain-paint',
  
  // Reduced motion media query
  reducedMotionQuery: '(prefers-reduced-motion: reduce)',
  
  // Performance budgets
  maxAnimationDuration: 1200, // ms
  targetFPS: 60,
  maxConcurrentAnimations: 8
} as const;

// Common animation variants
export const VARIANTS = {
  // Fade animations
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: ANIMATION_CONFIG.duration.normal, ease: ANIMATION_CONFIG.easing.natural }
    }
  },
  
  // Slide animations
  slideUp: {
    hidden: { opacity: 0, y: ANIMATION_CONFIG.distance.medium },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.natural }
    }
  },
  
  slideDown: {
    hidden: { opacity: 0, y: -ANIMATION_CONFIG.distance.medium },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.natural }
    }
  },
  
  // Scale animations
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.natural }
    }
  },
  
  // Stagger container
  staggerContainer: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: ANIMATION_CONFIG.stagger.normal,
        delayChildren: 0.1
      }
    }
  },
  
  // Interactive states
  interactive: {
    hover: {
      scale: 1.05,
      y: -4,
      boxShadow: '0 8px 25px rgba(34, 211, 238, 0.25)',
      transition: ANIMATION_CONFIG.easing.spring
    },
    
    tap: {
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  }
} as const;

// Animation helpers
export const getStaggeredVariants = (staggerDelay: number = ANIMATION_CONFIG.stagger.normal) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1
    }
  }
});

export const getSlideVariant = (direction: 'up' | 'down' | 'left' | 'right', distance?: number) => {
  const dist = distance || ANIMATION_CONFIG.distance.medium;
  
  const directions = {
    up: { y: dist },
    down: { y: -dist },
    left: { x: dist },
    right: { x: -dist }
  };
  
  return {
    hidden: { opacity: 0, ...directions[direction] },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { duration: ANIMATION_CONFIG.duration.slow, ease: ANIMATION_CONFIG.easing.natural }
    }
  };
};