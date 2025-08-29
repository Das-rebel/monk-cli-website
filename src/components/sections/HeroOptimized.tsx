/**
 * HeroOptimized Component
 * TreeQuest Architecture Track - Conversion-optimized hero section
 * Performance-first with staggered animations and accessibility
 */

"use client";

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, Variants } from 'framer-motion';
import { HeroReveal } from '@/components/ui/ScrollReveal';
import { PrimaryButton, SecondaryButton } from '@/components/ui/AnimatedButton';
import { StatCard } from '@/components/ui/InteractiveCard';
import { useReducedMotion, useAnimationVariants } from '@/hooks/useReducedMotion';
import { useResponsiveAnimation } from '@/hooks/useResponsiveAnimation';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG, VARIANTS } from '@/constants/animations';

interface HeroOptimizedProps {
  className?: string;
}

interface StatItem {
  value: string;
  label: string;
  prefix?: string;
}

const heroStats: StatItem[] = [
  { value: '300%', label: 'Faster Development', prefix: 'Up to' },
  { value: '50+', label: 'AI Models Supported' },
  { value: '10K+', label: 'Developers Using' },
  { value: '99.9%', label: 'Uptime Guaranteed' }
];

// Custom variants for hero-specific animations
const heroVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ANIMATION_CONFIG.stagger.hero,
      delayChildren: 0.1
    }
  }
};

const logoVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: ANIMATION_CONFIG.duration.normal, 
      ease: ANIMATION_CONFIG.easing.natural 
    }
  }
};

const headlineVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: ANIMATION_CONFIG.duration.hero, 
      ease: ANIMATION_CONFIG.easing.natural,
      delay: 0.2
    }
  }
};

const supportTextVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: ANIMATION_CONFIG.duration.slow, 
      ease: ANIMATION_CONFIG.easing.natural,
      delay: 0.4
    }
  }
};

const ctaVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      type: 'spring',
      stiffness: 400,
      damping: 25,
      delay: 0.6
    }
  }
};

const statsVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: ANIMATION_CONFIG.duration.slow,
      staggerChildren: 0.1,
      delayChildren: 0.8
    }
  }
};

const statItemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural
    }
  }
};

export const HeroOptimized: React.FC<HeroOptimizedProps> = ({ 
  className = '' 
}) => {
  const [isCtaPressed, setIsCtaPressed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { isMobile } = useResponsiveAnimation();
  
  // Mouse parallax effect for desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const parallaxX = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);
  const parallaxY = useTransform(mouseY, [-0.5, 0.5], [-10, 10]);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || isMobile) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const mouseXPercent = (e.clientX - centerX) / (rect.width / 2);
    const mouseYPercent = (e.clientY - centerY) / (rect.height / 2);
    
    mouseX.set(mouseXPercent * 0.1);
    mouseY.set(mouseYPercent * 0.1);
  };
  
  // Get optimized variants for accessibility
  const optimizedHeroVariants = useAnimationVariants(heroVariants);
  const optimizedLogoVariants = useAnimationVariants(logoVariants);
  const optimizedHeadlineVariants = useAnimationVariants(headlineVariants);
  const optimizedSupportTextVariants = useAnimationVariants(supportTextVariants);
  const optimizedCtaVariants = useAnimationVariants(ctaVariants);
  const optimizedStatsVariants = useAnimationVariants(statsVariants);
  
  const handlePrimaryClick = () => {
    // Primary CTA action - could navigate to installation/signup
    console.log('Primary CTA clicked: Try MONK CLI');
  };
  
  const handleSecondaryClick = () => {
    // Secondary CTA action - could navigate to documentation
    console.log('Secondary CTA clicked: Read the Docs');
  };
  
  return (
    <section
      className={`
        relative min-h-screen flex items-center justify-center overflow-hidden
        bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950
        ${className}
      `}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
      aria-label="MONK CLI Hero Section"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950 to-slate-950" />
      
      {/* Animated Grid Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(34, 211, 238, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(99, 102, 241, 0.1) 0%, transparent 50%)`,
          x: parallaxX,
          y: parallaxY
        }}
      />
      
      {/* Main Content Container */}
      <motion.div
        className={`
          relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center
          ${PERFORMANCE_CONFIG.containment}
        `}
        variants={optimizedHeroVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo/Brand Section */}
        <motion.div
          variants={optimizedLogoVariants}
          className="mb-8 lg:mb-12"
          aria-label="MONK CLI Logo"
        >
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="text-2xl lg:text-3xl font-bold text-white">M</span>
            </div>
            <div className="ml-4 text-left">
              <div className="text-xl lg:text-2xl font-bold text-white">MONK CLI</div>
              <div className="text-sm text-slate-400">AI-Powered Development</div>
            </div>
          </div>
        </motion.div>
        
        {/* Headline */}
        <motion.h1
          variants={optimizedHeadlineVariants}
          className="text-5xl lg:text-7xl xl:text-8xl font-bold mb-6 lg:mb-8"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #94a3b8 50%, #64748b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
          aria-label="Command smarter. Ship faster."
        >
          <span className="block">Command smarter.</span>
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
            Ship faster.
          </span>
        </motion.h1>
        
        {/* Supporting Text */}
        <motion.p
          variants={optimizedSupportTextVariants}
          className="text-xl lg:text-2xl text-slate-300 max-w-4xl mx-auto mb-12 lg:mb-16 leading-relaxed"
        >
          The next-generation AI-powered CLI that transforms how developers work. 
          Orchestrate complex tasks, route intelligently across 50+ AI models, 
          and accelerate your development workflow by up to 300%.
        </motion.p>
        
        {/* CTA Buttons */}
        <motion.div
          variants={optimizedCtaVariants}
          className="flex flex-col sm:flex-row gap-4 lg:gap-6 items-center justify-center mb-20 lg:mb-24"
        >
          <PrimaryButton
            size="lg"
            onClick={handlePrimaryClick}
            onMouseDown={() => setIsCtaPressed(true)}
            onMouseUp={() => setIsCtaPressed(false)}
            onMouseLeave={() => setIsCtaPressed(false)}
            className="min-w-[200px] text-lg font-semibold shadow-2xl"
            aria-label="Try MONK CLI - Primary action button"
          >
            <span>Try MONK CLI</span>
            <svg 
              className="w-5 h-5 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </PrimaryButton>
          
          <SecondaryButton
            size="lg"
            onClick={handleSecondaryClick}
            className="min-w-[200px] text-lg font-medium"
            aria-label="Read the Docs - Secondary action button"
          >
            <svg 
              className="w-5 h-5 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Read the Docs</span>
          </SecondaryButton>
        </motion.div>
        
        {/* Statistics Section */}
        <motion.div
          variants={optimizedStatsVariants}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl mx-auto"
          role="region"
          aria-label="MONK CLI Statistics and Social Proof"
        >
          {heroStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={useAnimationVariants(statItemVariants)}
              className="relative"
            >
              <StatCard className="h-full">
                <div className="text-center p-2">
                  {stat.prefix && (
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      {stat.prefix}
                    </div>
                  )}
                  <div className="text-2xl lg:text-3xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm lg:text-base text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              </StatCard>
            </motion.div>
          ))}
        </motion.div>
        
        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            transition: { 
              delay: 1.5,
              duration: 0.5
            }
          }}
          aria-label="Scroll down for more content"
        >
          <motion.div
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center"
            animate={{ 
              borderColor: ['rgba(255,255,255,0.2)', 'rgba(34,211,238,0.5)', 'rgba(255,255,255,0.2)']
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
          >
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
              animate={{ 
                y: [0, 12, 0],
                opacity: [1, 0.3, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: 'easeInOut' 
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
      
      {/* Performance Optimization Styles */}
      <style jsx>{`
        section {
          contain: layout style paint;
        }
      `}</style>
    </section>
  );
};

export default HeroOptimized;