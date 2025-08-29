/**
 * ScrollReveal Component
 * TreeQuest Animation Track - Performance-optimized scroll-triggered animations
 */

"use client";

import React, { useRef } from 'react';
import { motion, useInView, Variants } from 'framer-motion';
import { useReducedMotion, useAnimationVariants } from '@/hooks/useReducedMotion';
import { useResponsiveAnimation } from '@/hooks/useResponsiveAnimation';
import { ANIMATION_CONFIG, VIEWPORT_CONFIG, PERFORMANCE_CONFIG, getSlideVariant, getStaggeredVariants } from '@/constants/animations';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  viewport?: 'default' | 'eager' | 'lazy';
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  distance,
  duration = ANIMATION_CONFIG.duration.slow,
  delay = 0,
  stagger = ANIMATION_CONFIG.stagger.normal,
  viewport = 'default',
  className = '',
  as: Component = 'div'
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, VIEWPORT_CONFIG[viewport]);
  const { getOptimizedVariants } = useResponsiveAnimation();
  
  // Create base variants
  const baseVariants = getSlideVariant(direction, distance);
  
  // Add custom timing
  const customVariants: Variants = {
    ...baseVariants,
    visible: {
      ...baseVariants.visible,
      transition: {
        duration,
        delay,
        ease: ANIMATION_CONFIG.easing.natural,
        staggerChildren: stagger
      }
    }
  };
  
  // Optimize for device and accessibility
  const optimizedVariants = useAnimationVariants(
    getOptimizedVariants(customVariants),
    {
      hidden: { opacity: 0 },
      visible: { 
        opacity: 1,
        transition: { duration: 0.2 }
      }
    }
  );
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={optimizedVariants}
      className={`${className} ${PERFORMANCE_CONFIG.gpuAcceleration}`}
    >
      {children}
    </motion.div>
  );
};

// Staggered children variant
export const ScrollRevealStagger: React.FC<ScrollRevealProps> = ({
  children,
  stagger = ANIMATION_CONFIG.stagger.normal,
  delay = 0,
  viewport = 'default',
  className = ''
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, VIEWPORT_CONFIG[viewport]);
  const { getOptimizedVariants } = useResponsiveAnimation();
  
  const staggerVariants = getStaggeredVariants(stagger);
  const optimizedVariants = useAnimationVariants(
    getOptimizedVariants({
      ...staggerVariants,
      visible: {
        ...staggerVariants.visible,
        transition: {
          ...staggerVariants.visible.transition,
          delayChildren: delay
        }
      }
    })
  );
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={optimizedVariants}
      className={`${className} ${PERFORMANCE_CONFIG.containment}`}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { 
              opacity: 1, 
              y: 0,
              transition: { duration: ANIMATION_CONFIG.duration.normal }
            }
          }}
          className={PERFORMANCE_CONFIG.gpuAcceleration}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

// Performance-optimized variant for hero sections
export const HeroReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = ''
}) => {
  const { getOptimizedVariants } = useResponsiveAnimation();
  
  const heroVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: ANIMATION_CONFIG.stagger.hero,
        delayChildren: 0.2
      }
    }
  };
  
  const optimizedVariants = useAnimationVariants(
    getOptimizedVariants(heroVariants)
  );
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={optimizedVariants}
      className={`${className} ${PERFORMANCE_CONFIG.containment}`}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          variants={{
            hidden: { opacity: 0, y: 60, scale: 0.95 },
            visible: { 
              opacity: 1, 
              y: 0, 
              scale: 1,
              transition: { 
                duration: ANIMATION_CONFIG.duration.hero, 
                ease: ANIMATION_CONFIG.easing.natural 
              }
            }
          }}
          className={PERFORMANCE_CONFIG.gpuAcceleration}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};