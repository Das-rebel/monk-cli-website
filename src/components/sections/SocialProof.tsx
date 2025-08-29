/**
 * SocialProof Component
 * TreeQuest Content Track - Animated statistics with scroll-triggered reveals
 * Builds credibility through performance metrics and user adoption data
 */

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { 
  UserGroupIcon, 
  CheckBadgeIcon, 
  BoltIcon,
  ChartBarIcon 
} from '@heroicons/react/24/outline';
import { ScrollReveal, ScrollRevealStagger } from '@/components/ui/ScrollReveal';
import { StatCard } from '@/components/ui/InteractiveCard';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Statistics data with animated counters
interface StatisticData {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  context: string;
  icon: React.ComponentType<{ className?: string }>;
  glowColor: 'cyan' | 'emerald' | 'amber' | 'rose';
  description: string;
}

const STATISTICS: StatisticData[] = [
  {
    id: 'developers',
    label: 'Developers',
    value: 15000,
    suffix: '+',
    context: 'Active Users',
    icon: UserGroupIcon,
    glowColor: 'cyan',
    description: 'Growing community of developers using TreeQuest for AI-powered development'
  },
  {
    id: 'success-rate',
    label: 'Success Rate',
    value: 98,
    suffix: '%',
    context: 'Task Success',
    icon: CheckBadgeIcon,
    glowColor: 'emerald',
    description: 'High reliability rate for complex development tasks and code generation'
  },
  {
    id: 'response-time',
    label: 'Response Time',
    value: 220,
    suffix: 'ms',
    context: 'Avg Response',
    icon: BoltIcon,
    glowColor: 'amber',
    description: 'Lightning-fast response times for optimal developer experience'
  }
];

// Animated Counter Component with easing
interface AnimatedCounterProps {
  from?: number;
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  shouldAnimate: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  duration = 2000,
  prefix = '',
  suffix = '',
  className = '',
  shouldAnimate
}) => {
  const [displayValue, setDisplayValue] = useState(from);
  const prefersReducedMotion = useReducedMotion();
  
  // Use motion values for smooth animation
  const motionValue = useMotionValue(from);
  const springValue = useSpring(motionValue, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });
  
  useEffect(() => {
    if (!shouldAnimate) return;
    
    // Immediate update for reduced motion users
    if (prefersReducedMotion) {
      setDisplayValue(to);
      return;
    }
    
    // Animate to target value
    motionValue.set(to);
    
    // Subscribe to spring value changes
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest));
    });
    
    return unsubscribe;
  }, [shouldAnimate, to, motionValue, springValue, prefersReducedMotion]);
  
  // Format large numbers with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };
  
  return (
    <span className={className} role="text" aria-live="polite">
      {prefix}{formatNumber(displayValue)}{suffix}
    </span>
  );
};

// Individual Statistic Card Component
interface StatCardProps {
  stat: StatisticData;
  shouldAnimate: boolean;
  index: number;
}

const StatisticCard: React.FC<StatCardProps> = ({ stat, shouldAnimate, index }) => {
  const [isPulsing, setIsPulsing] = useState(false);
  
  // Create a pulsing effect after animation completes
  useEffect(() => {
    if (!shouldAnimate) return;
    
    const timer = setTimeout(() => {
      setIsPulsing(true);
      
      // Stop pulsing after a few cycles
      setTimeout(() => setIsPulsing(false), 3000);
    }, 2000 + (index * 300)); // Staggered pulsing
    
    return () => clearTimeout(timer);
  }, [shouldAnimate, index]);
  
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40, scale: 0.95 },
        visible: { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          transition: { 
            duration: ANIMATION_CONFIG.duration.slow,
            delay: index * 0.1,
            ease: ANIMATION_CONFIG.easing.natural
          }
        }
      }}
    >
      <StatCard className="h-full">
        <div className="text-center space-y-4">
          {/* Icon with pulsing effect */}
          <motion.div
            className="flex justify-center"
            animate={isPulsing ? {
              scale: [1, 1.1, 1],
              opacity: [1, 0.8, 1]
            } : {}}
            transition={{
              duration: 1,
              repeat: isPulsing ? 2 : 0,
              ease: "easeInOut"
            }}
          >
            <div className={`
              p-3 rounded-2xl bg-gradient-to-br 
              ${stat.glowColor === 'cyan' ? 'from-cyan-500/20 to-blue-500/20' :
                stat.glowColor === 'emerald' ? 'from-emerald-500/20 to-green-500/20' :
                stat.glowColor === 'amber' ? 'from-amber-500/20 to-orange-500/20' :
                'from-rose-500/20 to-pink-500/20'}
              border border-white/10
            `}>
              <stat.icon className={`
                w-8 h-8 
                ${stat.glowColor === 'cyan' ? 'text-cyan-400' :
                  stat.glowColor === 'emerald' ? 'text-emerald-400' :
                  stat.glowColor === 'amber' ? 'text-amber-400' :
                  'text-rose-400'}
              `} />
            </div>
          </motion.div>
          
          {/* Animated statistic value */}
          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-bold text-white">
              <AnimatedCounter
                to={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                shouldAnimate={shouldAnimate}
                className="tabular-nums"
              />
            </div>
            <div className="text-lg font-medium text-white/90">
              {stat.label}
            </div>
            <div className={`
              text-sm font-medium
              ${stat.glowColor === 'cyan' ? 'text-cyan-400' :
                stat.glowColor === 'emerald' ? 'text-emerald-400' :
                stat.glowColor === 'amber' ? 'text-amber-400' :
                'text-rose-400'}
            `}>
              {stat.context}
            </div>
          </div>
          
          {/* Description */}
          <p className="text-sm text-white/70 leading-relaxed">
            {stat.description}
          </p>
        </div>
      </StatCard>
    </motion.div>
  );
};

// Main SocialProof Component
export const SocialProof: React.FC = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, {
    once: true,
    margin: '-20px 0px'
  });
  
  // Trigger animation when section comes into view
  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);
  
  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
      aria-labelledby="social-proof-heading"
    >
      {/* Background with subtle pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal direction="up" className="text-center mb-16">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ChartBarIcon className="w-8 h-8 text-cyan-400 mx-auto mb-4" />
            </motion.div>
            
            <h2 
              id="social-proof-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4"
            >
              Trusted by{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Developers
              </span>{' '}
              Worldwide
            </h2>
            
            <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              Join thousands of developers who trust TreeQuest for their AI-powered development needs. 
              See why our platform leads in performance and reliability.
            </p>
          </div>
        </ScrollReveal>
        
        {/* Statistics Grid */}
        <ScrollRevealStagger stagger={0.1} className="mt-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {STATISTICS.map((stat, index) => (
              <StatisticCard
                key={stat.id}
                stat={stat}
                shouldAnimate={hasAnimated}
                index={index}
              />
            ))}
          </div>
        </ScrollRevealStagger>
        
        {/* Additional Context */}
        <ScrollReveal direction="up" delay={0.4} className="text-center mt-16">
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10"
            whileHover={{ 
              scale: 1.02,
              backgroundColor: 'rgba(255, 255, 255, 0.08)'
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 border-2 border-white/20"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                />
              ))}
            </div>
            <span className="text-sm font-medium text-white/80">
              Live metrics updated in real-time
            </span>
            <motion.div
              className="w-2 h-2 rounded-full bg-emerald-400"
              animate={{
                opacity: [1, 0.5, 1],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default SocialProof;