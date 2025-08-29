/**
 * InteractiveCard Component
 * TreeQuest Animation Track - Sophisticated hover effects with 3D transforms
 */

"use client";

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useResponsiveAnimation } from '@/hooks/useResponsiveAnimation';
import { ClientOnly } from '@/components/ui/ClientOnly';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  intensity?: 'subtle' | 'medium' | 'strong';
  glowColor?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'indigo';
  disabled?: boolean;
}

const glowColors = {
  cyan: 'rgba(34, 211, 238, 0.15)',
  emerald: 'rgba(16, 185, 129, 0.15)',
  amber: 'rgba(245, 158, 11, 0.15)',
  rose: 'rgba(244, 63, 94, 0.15)',
  indigo: 'rgba(99, 102, 241, 0.15)'
};

const intensitySettings = {
  subtle: {
    scale: 1.02,
    rotateX: 2,
    rotateY: 2,
    lift: -4,
    glowIntensity: 0.1
  },
  medium: {
    scale: 1.05,
    rotateX: 5,
    rotateY: 5,
    lift: -8,
    glowIntensity: 0.2
  },
  strong: {
    scale: 1.08,
    rotateX: 8,
    rotateY: 8,
    lift: -12,
    glowIntensity: 0.3
  }
};

export const InteractiveCard: React.FC<InteractiveCardProps> = ({
  children,
  className = '',
  onClick,
  href,
  intensity = 'medium',
  glowColor = 'cyan',
  disabled = false
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const prefersReducedMotion = useReducedMotion();
  const { isMobile, isClient } = useResponsiveAnimation();
  
  // Mouse position tracking for 3D effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Spring animations for smooth following
  const springConfig = { stiffness: 300, damping: 30 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  
  const settings = intensitySettings[intensity];
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || prefersReducedMotion || isMobile) return;
    
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const mouseXPercent = (e.clientX - centerX) / (rect.width / 2);
      const mouseYPercent = (e.clientY - centerY) / (rect.height / 2);
      
      mouseX.set(mouseXPercent * 0.1);
      mouseY.set(mouseYPercent * 0.1);
    }
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
    mouseX.set(0);
    mouseY.set(0);
  };
  
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };
  
  // Simplified version for SSR, reduced motion, or mobile
  if (!isClient || prefersReducedMotion || isMobile) {
    const Component = href ? motion.a : motion.div;
    
    return (
      <Component
        ref={cardRef}
        href={href}
        onClick={handleClick}
        className={`
          block p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10
          transition-all duration-300 hover:bg-white/7.5 hover:border-white/20
          ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
          ${className}
        `}
        whileHover={!disabled && isClient ? { y: -2 } : undefined}
        whileTap={!disabled && isClient ? { scale: 0.98 } : undefined}
      >
        {children}
      </Component>
    );
  }
  
  const Component = href ? motion.a : motion.div;
  
  return (
    <div className="relative group perspective-1000">
      <Component
        ref={cardRef}
        href={href}
        onClick={handleClick}
        onMouseEnter={() => !disabled && setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseDown={() => !disabled && setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        className={`
          block p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10
          transform-gpu will-change-transform relative overflow-hidden
          ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}
          ${className}
        `}
        style={{
          transformStyle: 'preserve-3d',
          perspective: 1000
        }}
        animate={{
          scale: isPressed ? 0.98 : isHovered ? settings.scale : 1,
          y: isHovered ? settings.lift : 0,
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          borderColor: isHovered ? 'rgba(34, 211, 238, 0.3)' : 'rgba(255, 255, 255, 0.1)'
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 25,
          borderColor: { duration: 0.3 }
        }}
      >
        {children}
        
        {/* Animated glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl -z-10 pointer-events-none"
          style={{
            background: `radial-gradient(circle at center, ${glowColors[glowColor]}, transparent 70%)`
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: isHovered ? settings.glowIntensity : 0,
            scale: isHovered ? 1.1 : 0.8
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Shine effect on hover */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            style={{
              transform: 'translateX(-100%) rotate(45deg)',
              width: '200%',
              height: '200%'
            }}
            animate={{
              x: isHovered ? '100%' : '-100%'
            }}
            transition={{
              duration: 0.8,
              ease: 'easeInOut',
              delay: 0.1
            }}
          />
        </motion.div>
        
        {/* Ripple effect on click */}
        {isPressed && (
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, rgba(255, 255, 255, 0.3), transparent 50%)`
            }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </Component>
    </div>
  );
};

// Specialized variants for different content types
export const FeatureCard: React.FC<Omit<InteractiveCardProps, 'intensity' | 'glowColor'>> = (props) => (
  <InteractiveCard intensity="medium" glowColor="cyan" {...props} />
);

export const StatCard: React.FC<Omit<InteractiveCardProps, 'intensity' | 'glowColor'>> = (props) => (
  <InteractiveCard intensity="subtle" glowColor="emerald" {...props} />
);

export const CTACard: React.FC<Omit<InteractiveCardProps, 'intensity' | 'glowColor'>> = (props) => (
  <InteractiveCard intensity="strong" glowColor="amber" {...props} />
);