/**
 * LoadingSpinner Component
 * TreeQuest Content Track - Progressive loading indicators
 */

"use client";

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  label?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className = '',
  label = 'Loading...'
}) => {
  const prefersReducedMotion = useReducedMotion();
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  const spinAnimation = prefersReducedMotion ? {} : {
    animate: { rotate: 360 },
    transition: { 
      duration: 1, 
      repeat: Infinity, 
      ease: "linear" 
    }
  };

  return (
    <div className={`flex items-center justify-center ${className}`} aria-label={label}>
      <motion.div
        className={`${sizeClasses[size]} border-2 border-cyan-500/30 border-t-cyan-500 rounded-full`}
        {...spinAnimation}
      />
      <span className="sr-only">{label}</span>
    </div>
  );
};

// Skeleton loader for content
export const SkeletonLoader: React.FC<{ className?: string }> = ({ className = '' }) => {
  const prefersReducedMotion = useReducedMotion();
  
  const pulseAnimation = prefersReducedMotion ? {} : {
    animate: { opacity: [0.5, 0.8, 0.5] },
    transition: { 
      duration: 1.5, 
      repeat: Infinity, 
      ease: "easeInOut" 
    }
  };

  return (
    <motion.div 
      className={`bg-slate-800/50 rounded ${className}`}
      {...pulseAnimation}
    />
  );
};

export default LoadingSpinner;