/**
 * useReducedMotion Hook
 * TreeQuest Animation Track - Accessibility-first motion preferences
 */

"use client";

import { useEffect, useState } from 'react';
import { PERFORMANCE_CONFIG } from '@/constants/animations';

export const useReducedMotion = (): boolean => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    // Check if we're in a browser environment
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(PERFORMANCE_CONFIG.reducedMotionQuery);
    
    // Set initial state
    setPrefersReducedMotion(mediaQuery.matches);
    
    // Handle changes to user preference
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      
      // Optional: Log preference changes in development
      if (process.env.NODE_ENV === 'development') {
        console.log('Motion preference changed:', event.matches ? 'reduced' : 'full');
      }
    };

    // Add event listener
    mediaQuery.addEventListener('change', handleChange);
    
    // Cleanup
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Return false during SSR and initial render to avoid hydration mismatch
  if (!isClient || prefersReducedMotion === null) {
    return false;
  }

  return prefersReducedMotion;
};

// Helper hook for animation-safe variants
export const useAnimationVariants = (variants: any, reducedVariants?: any) => {
  const prefersReducedMotion = useReducedMotion();
  
  if (prefersReducedMotion && reducedVariants) {
    return reducedVariants;
  }
  
  if (prefersReducedMotion) {
    // Auto-generate reduced motion variants
    return {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: { duration: 0.2 }
      }
    };
  }
  
  return variants;
};