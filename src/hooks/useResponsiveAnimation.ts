/**
 * useResponsiveAnimation Hook
 * TreeQuest Animation Track - Mobile-optimized animation variants
 */

"use client";

import { useEffect, useState } from 'react';
import { ANIMATION_CONFIG } from '@/constants/animations';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
}

export const useResponsiveAnimation = () => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isMobile: false,
    isTablet: false,
    isDesktop: false  // Don't assume any device type initially
  });
  
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;
    
    const checkDeviceType = () => {
      const width = window.innerWidth;
      
      setDeviceInfo({
        isMobile: width < 640,
        isTablet: width >= 640 && width < 1024,
        isDesktop: width >= 1024
      });
    };

    // Check on mount
    checkDeviceType();
    
    // Add resize listener with passive option for performance
    window.addEventListener('resize', checkDeviceType, { passive: true });
    
    return () => {
      window.removeEventListener('resize', checkDeviceType);
    };
  }, [isClient]);

  // Get optimized variants based on device type
  const getOptimizedVariants = (desktopVariants: any, mobileVariants?: any) => {
    // Return simple variants during SSR and initial render
    if (!isClient) {
      return desktopVariants;
    }
    
    if (deviceInfo.isMobile && mobileVariants) {
      return mobileVariants;
    }
    
    if (deviceInfo.isMobile) {
      // Auto-optimize desktop variants for mobile
      return optimizeForMobile(desktopVariants);
    }
    
    return desktopVariants;
  };
  
  return {
    ...deviceInfo,
    getOptimizedVariants,
    isClient  // Expose client state for conditional rendering
  };
};

// Auto-optimization function for mobile variants
const optimizeForMobile = (variants: any) => {
  if (!variants || typeof variants !== 'object') return variants;
  
  const optimized = { ...variants };
  
  // Reduce animation distances
  if (optimized.hidden?.y) {
    optimized.hidden.y = Math.min(Math.abs(optimized.hidden.y), 30) * Math.sign(optimized.hidden.y);
  }
  
  if (optimized.hidden?.x) {
    optimized.hidden.x = Math.min(Math.abs(optimized.hidden.x), 30) * Math.sign(optimized.hidden.x);
  }
  
  // Speed up transitions
  if (optimized.visible?.transition?.duration) {
    optimized.visible.transition.duration *= 0.7;
  }
  
  // Reduce stagger timing
  if (optimized.visible?.transition?.staggerChildren) {
    optimized.visible.transition.staggerChildren *= 0.5;
  }
  
  return optimized;
};

// Performance monitoring for mobile
export const useAnimationPerformance = () => {
  const [fps, setFps] = useState(60);
  
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    
    const measureFPS = (currentTime: number) => {
      frameCount++;
      
      if (currentTime >= lastTime + 1000) {
        const currentFPS = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setFps(currentFPS);
        
        // Log performance warnings
        if (currentFPS < 50) {
          console.warn(`Animation performance warning: ${currentFPS} FPS`);
        }
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };
    
    const animationId = requestAnimationFrame(measureFPS);
    
    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);
  
  return { fps };
};