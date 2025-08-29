/**
 * AnimatedButton Component
 * TreeQuest Animation Track - High-performance interactive button with tactile feedback
 */

"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';

interface AnimatedButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const buttonVariants: Variants = {
  idle: { 
    scale: 1, 
    y: 0,
    boxShadow: '0 4px 12px rgba(34, 211, 238, 0.15)' 
  },
  hover: { 
    scale: 1.05,
    y: -2,
    boxShadow: '0 8px 25px rgba(34, 211, 238, 0.25)',
    transition: ANIMATION_CONFIG.easing.spring
  },
  press: { 
    scale: 0.98,
    y: 0,
    boxShadow: '0 2px 8px rgba(34, 211, 238, 0.1)',
    transition: { duration: 0.1 }
  },
  loading: {
    scale: 1,
    y: 0,
    transition: { duration: 0.2 }
  }
};

const spinnerVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotate: 0 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 360,
    transition: {
      opacity: { duration: 0.2 },
      scale: { duration: 0.2 },
      rotate: { duration: 1, repeat: Infinity, ease: 'linear' }
    }
  }
};

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  onClick,
  className = '',
  type = 'button'
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  
  const baseClasses = {
    primary: 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white border-0',
    secondary: 'bg-slate-900 text-slate-200 border border-white/10 hover:border-white/20',
    ghost: 'bg-transparent text-slate-300 border border-white/10 hover:bg-white/5'
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  const handleClick = () => {
    if (!disabled && !isLoading && onClick) {
      onClick();
    }
  };
  
  // Simplified animations for reduced motion
  if (prefersReducedMotion) {
    return (
      <button
        type={type}
        onClick={handleClick}
        disabled={disabled || isLoading}
        className={`
          inline-flex items-center justify-center gap-2 rounded-lg font-medium
          transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50
          disabled:opacity-60 disabled:cursor-not-allowed relative overflow-hidden
          ${baseClasses[variant]} ${sizeClasses[size]} ${className}
        `}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
            <span className="opacity-70">Loading...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
  
  return (
    <motion.button
      type={type}
      onClick={handleClick}
      disabled={disabled || isLoading}
      variants={buttonVariants}
      initial="idle"
      animate={isLoading ? "loading" : "idle"}
      whileHover={!disabled && !isLoading ? "hover" : undefined}
      whileTap={!disabled && !isLoading ? "press" : undefined}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onMouseLeave={() => setIsPressed(false)}
      className={`
        inline-flex items-center justify-center gap-2 rounded-lg font-medium
        focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-slate-900
        disabled:cursor-not-allowed relative overflow-hidden select-none
        ${baseClasses[variant]} ${sizeClasses[size]} ${className}
        ${PERFORMANCE_CONFIG.gpuAcceleration}
      `}
      style={{
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            variants={spinnerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="flex items-center gap-2"
          >
            <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full" />
            <span className="opacity-70">Loading...</span>
          </motion.div>
        ) : (
          <motion.span
            key="content"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15 }}
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
      
      {/* Ripple effect on press */}
      <AnimatePresence>
        {isPressed && !disabled && !isLoading && (
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 bg-white rounded-lg pointer-events-none"
            style={{ originX: 0.5, originY: 0.5 }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
};

// Specialized variants for different use cases
export const PrimaryButton: React.FC<Omit<AnimatedButtonProps, 'variant'>> = (props) => (
  <AnimatedButton variant="primary" {...props} />
);

export const SecondaryButton: React.FC<Omit<AnimatedButtonProps, 'variant'>> = (props) => (
  <AnimatedButton variant="secondary" {...props} />
);

export const GhostButton: React.FC<Omit<AnimatedButtonProps, 'variant'>> = (props) => (
  <AnimatedButton variant="ghost" {...props} />
);