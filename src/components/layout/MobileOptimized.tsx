/**
 * MobileOptimized Component
 * TreeQuest Content Track - Enhanced mobile interactions and touch-optimized UX
 * Focus: 44px+ touch targets, swipe gestures, optimized animations, accessibility
 */

'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo, Variants } from 'framer-motion';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';
import { useResponsiveAnimation } from '@/hooks/useResponsiveAnimation';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MobileOptimizedProps {
  children: React.ReactNode;
  enableSwipeGestures?: boolean;
  className?: string;
  orientation?: 'portrait' | 'landscape' | 'auto';
}

interface TouchTarget {
  minSize: number;
  spacing: number;
  feedback: boolean;
}

interface SwipeState {
  direction: 'left' | 'right' | 'up' | 'down' | null;
  distance: number;
  velocity: number;
}

interface MenuState {
  isOpen: boolean;
  activeSection: string | null;
  swipeOffset: number;
}

// Mobile-optimized touch targets (WCAG AAA compliance)
const TOUCH_TARGETS: TouchTarget = {
  minSize: 44, // pixels - WCAG minimum
  spacing: 8,  // pixels between targets
  feedback: true // haptic/visual feedback
};

// Mobile-specific animation variants
const mobileAnimationVariants = {
  // Faster, shorter animations for mobile
  slideIn: {
    hidden: { x: '100%', opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94] // Optimized mobile easing
      }
    }
  },
  
  // Reduced motion for performance
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.2 }
    }
  },
  
  // Touch feedback animations
  touchFeedback: {
    initial: { scale: 1 },
    pressed: { 
      scale: 0.95,
      transition: { duration: 0.1 }
    },
    released: { 
      scale: 1,
      transition: { duration: 0.15, ease: 'easeOut' }
    }
  },
  
  // Swipe menu animations
  menuSlide: {
    closed: {
      x: '-100%',
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    open: {
      x: 0,
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    }
  }
};

export const MobileOptimized: React.FC<MobileOptimizedProps> = ({
  children,
  enableSwipeGestures = true,
  className = '',
  orientation = 'auto'
}) => {
  const [isMobile, setIsMobile] = useState(false);
  const [menuState, setMenuState] = useState<MenuState>({
    isOpen: false,
    activeSection: null,
    swipeOffset: 0
  });
  const [swipeState, setSwipeState] = useState<SwipeState>({
    direction: null,
    distance: 0,
    velocity: 0
  });
  const [focusedElement, setFocusedElement] = useState<string | null>(null);
  const [orientation_, setOrientation] = useState<'portrait' | 'landscape'>('portrait');

  const containerRef = useRef<HTMLDivElement>(null);
  const { isMobile: isResponsiveMobile, getOptimizedVariants } = useResponsiveAnimation();
  const prefersReducedMotion = useReducedMotion();
  
  // Motion values for swipe gestures
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5]);

  // Detect mobile device and orientation
  useEffect(() => {
    const checkDevice = () => {
      const mobile = window.innerWidth < 640 || 
                    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(mobile);
      
      if (orientation === 'auto') {
        setOrientation(window.innerHeight > window.innerWidth ? 'portrait' : 'landscape');
      }
    };

    checkDevice();
    window.addEventListener('resize', checkDevice);
    window.addEventListener('orientationchange', checkDevice);

    return () => {
      window.removeEventListener('resize', checkDevice);
      window.removeEventListener('orientationchange', checkDevice);
    };
  }, [orientation]);

  // Enhanced touch feedback with haptics (if available)
  const provideTouchFeedback = useCallback((type: 'light' | 'medium' | 'heavy' = 'light') => {
    // Visual feedback
    const element = document.activeElement as HTMLElement;
    if (element) {
      element.style.transform = 'scale(0.95)';
      setTimeout(() => {
        element.style.transform = 'scale(1)';
      }, 100);
    }

    // Haptic feedback (iOS Safari, Chrome Android)
    if ('vibrate' in navigator) {
      const patterns = {
        light: [10],
        medium: [20],
        heavy: [30]
      };
      navigator.vibrate(patterns[type]);
    }
  }, []);

  // Swipe gesture handling
  const handlePanStart = useCallback(() => {
    if (!enableSwipeGestures) return;
    provideTouchFeedback('light');
  }, [enableSwipeGestures, provideTouchFeedback]);

  const handlePan = useCallback((event: MouseEvent | TouchEvent, info: PanInfo) => {
    if (!enableSwipeGestures || !isMobile) return;

    const { offset, velocity } = info;
    const absOffsetX = Math.abs(offset.x);
    const absOffsetY = Math.abs(offset.y);

    // Determine swipe direction
    let direction: SwipeState['direction'] = null;
    if (absOffsetX > absOffsetY && absOffsetX > 50) {
      direction = offset.x > 0 ? 'right' : 'left';
    } else if (absOffsetY > absOffsetX && absOffsetY > 50) {
      direction = offset.y > 0 ? 'down' : 'up';
    }

    setSwipeState({
      direction,
      distance: Math.max(absOffsetX, absOffsetY),
      velocity: Math.max(Math.abs(velocity.x), Math.abs(velocity.y))
    });

    // Update menu state for left/right swipes
    if (direction === 'right' && !menuState.isOpen && offset.x > 100) {
      setMenuState(prev => ({ ...prev, isOpen: true }));
      provideTouchFeedback('medium');
    } else if (direction === 'left' && menuState.isOpen && offset.x < -100) {
      setMenuState(prev => ({ ...prev, isOpen: false }));
      provideTouchFeedback('medium');
    }
  }, [enableSwipeGestures, isMobile, menuState.isOpen, provideTouchFeedback]);

  const handlePanEnd = useCallback(() => {
    if (!enableSwipeGestures) return;
    
    // Reset swipe state
    setTimeout(() => {
      setSwipeState({
        direction: null,
        distance: 0,
        velocity: 0
      });
    }, 300);
  }, [enableSwipeGestures]);

  // Focus management for keyboard navigation
  const handleFocus = useCallback((elementId: string) => {
    setFocusedElement(elementId);
    
    // Ensure focused element is visible
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'nearest',
        inline: 'nearest'
      });
    }
  }, []);

  // Optimized animation variants for mobile
  const optimizedVariants = getOptimizedVariants(
    mobileAnimationVariants.slideIn,
    prefersReducedMotion ? mobileAnimationVariants.fadeIn : undefined
  );

  // Mobile navigation menu
  const MobileMenu = () => (
    <AnimatePresence>
      {menuState.isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-40"
            onClick={() => setMenuState(prev => ({ ...prev, isOpen: false }))}
          />
          
          {/* Menu Panel */}
          <motion.nav
            variants={mobileAnimationVariants.menuSlide}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed left-0 top-0 h-full w-80 bg-slate-800 shadow-xl z-50 overflow-y-auto"
            role="navigation"
            aria-label="Mobile navigation menu"
          >
            <div className="p-6">
              {/* Close button */}
              <button
                onClick={() => setMenuState(prev => ({ ...prev, isOpen: false }))}
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition-colors"
                style={{ minWidth: TOUCH_TARGETS.minSize, minHeight: TOUCH_TARGETS.minSize }}
                aria-label="Close navigation menu"
              >
                ✕
              </button>

              {/* Menu items */}
              <div className="mt-8 space-y-2">
                {['Features', 'Architecture', 'Benchmarks', 'Enterprise', 'Docs'].map((item) => (
                  <motion.button
                    key={item}
                    whileTap={mobileAnimationVariants.touchFeedback.pressed}
                    className="w-full text-left p-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    style={{ 
                      minHeight: TOUCH_TARGETS.minSize,
                      marginBottom: TOUCH_TARGETS.spacing 
                    }}
                    onClick={() => {
                      setMenuState(prev => ({ ...prev, activeSection: item, isOpen: false }));
                      provideTouchFeedback('light');
                    }}
                  >
                    {item}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );

  // Touch-optimized form elements
  const TouchOptimizedInput: React.FC<{
    type: string;
    placeholder: string;
    id: string;
    label: string;
  }> = ({ type, placeholder, id, label }) => (
    <div className="relative">
      <label 
        htmlFor={id}
        className="block text-sm font-medium text-slate-300 mb-2"
      >
        {label}
      </label>
      <motion.input
        id={id}
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-4 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-400 
                   focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 focus:outline-none
                   touch-manipulation"
        style={{ 
          minHeight: TOUCH_TARGETS.minSize,
          fontSize: isMobile ? '16px' : '14px' // Prevent zoom on iOS
        }}
        onFocus={() => handleFocus(id)}
        whileFocus={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      />
      {focusedElement === id && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full"
        />
      )}
    </div>
  );

  if (!isMobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={containerRef}
      className={`mobile-optimized ${className} ${PERFORMANCE_CONFIG.containment}`}
      style={{
        touchAction: enableSwipeGestures ? 'pan-y' : 'auto',
        WebkitOverflowScrolling: 'touch',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      {/* Mobile header with menu trigger */}
      <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="flex items-center justify-between p-4">
          <button
            onClick={() => setMenuState(prev => ({ ...prev, isOpen: true }))}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            style={{ minWidth: TOUCH_TARGETS.minSize, minHeight: TOUCH_TARGETS.minSize }}
            aria-label="Open navigation menu"
            onTouchStart={() => provideTouchFeedback('light')}
          >
            ☰
          </button>
          
          <h1 className="text-lg font-mono text-white">MONK CLI</h1>
          
          <div className="w-10" /> {/* Spacer for centering */}
        </div>
      </header>

      {/* Swipe-enabled content area */}
      <motion.div
        className="relative"
        onPanStart={handlePanStart}
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        style={{ x, opacity }}
      >
        {children}
      </motion.div>

      {/* Mobile navigation menu */}
      <MobileMenu />

      {/* Touch-optimized floating action button */}
      <motion.button
        className="fixed bottom-6 right-6 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-full shadow-lg
                   flex items-center justify-center z-40"
        style={{ 
          width: TOUCH_TARGETS.minSize + 12, 
          height: TOUCH_TARGETS.minSize + 12 
        }}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onTouchStart={() => provideTouchFeedback('medium')}
        aria-label="Get started"
      >
        <span className="text-xl">🚀</span>
      </motion.button>

      {/* Swipe indicator */}
      {swipeState.direction && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                     bg-slate-800 text-white px-4 py-2 rounded-lg shadow-lg z-50 pointer-events-none"
        >
          Swipe {swipeState.direction} detected
        </motion.div>
      )}

      {/* Optimized form example */}
      <div className="p-6 space-y-6">
        <TouchOptimizedInput
          type="email"
          placeholder="Enter your email"
          id="mobile-email"
          label="Email Address"
        />
        
        <motion.button
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium
                     flex items-center justify-center gap-2 touch-manipulation"
          style={{ 
            minHeight: TOUCH_TARGETS.minSize + 8,
            fontSize: '16px' 
          }}
          whileTap={mobileAnimationVariants.touchFeedback.pressed}
          onTouchStart={() => provideTouchFeedback('medium')}
        >
          <span>Get Started</span>
          <span>→</span>
        </motion.button>
      </div>

      {/* Screen reader announcements */}
      <div 
        role="status" 
        aria-live="polite" 
        className="sr-only"
        aria-atomic="true"
      >
        {menuState.isOpen && 'Navigation menu opened'}
        {swipeState.direction && `Swipe ${swipeState.direction} gesture detected`}
        {focusedElement && `Focused on ${focusedElement}`}
      </div>

      {/* Performance monitoring for mobile */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed top-20 left-2 text-xs text-slate-500 bg-slate-900/80 p-2 rounded">
          <div>Orientation: {orientation_}</div>
          <div>Touch: {enableSwipeGestures ? 'Enabled' : 'Disabled'}</div>
          <div>Menu: {menuState.isOpen ? 'Open' : 'Closed'}</div>
          {swipeState.direction && (
            <div>Swipe: {swipeState.direction} ({Math.round(swipeState.distance)}px)</div>
          )}
        </div>
      )}
    </motion.div>
  );
};