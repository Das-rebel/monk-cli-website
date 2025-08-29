/**
 * FeaturesMinimal Component
 * TreeQuest Architecture Track - Strategic feature showcase with scroll-triggered animations
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal, ScrollRevealStagger } from '@/components/ui/ScrollReveal';
import { FeatureCard } from '@/components/ui/InteractiveCard';

// Feature data interface
interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
}

// Strategic feature set - reduced to 3 core capabilities
const features: Feature[] = [
  {
    id: 'smart-analysis',
    title: 'Smart Analysis',
    description: 'Deep code analysis with runtime insights and optimization recommendations',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    gradientFrom: '#FF6B35',
    gradientTo: '#F7931E'
  },
  {
    id: 'test-generation',
    title: 'Test Generation',
    description: 'Comprehensive test suites with coverage analysis and pattern detection',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    gradientFrom: '#10B981',
    gradientTo: '#059669'
  },
  {
    id: 'zero-downtime-deploy',
    title: 'Zero-Downtime Deploy',
    description: 'Advanced deployment strategies with automatic rollback capabilities',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradientFrom: '#3B82F6',
    gradientTo: '#1D4ED8'
  }
];

// Individual feature card component with hover animations
const FeatureCardItem: React.FC<{ feature: Feature; index: number }> = ({ feature, index }) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { 
            duration: 0.6,
            delay: index * 0.2,
            ease: [0.25, 0.46, 0.45, 0.94]
          }
        }
      }}
      className="h-full"
    >
      <FeatureCard className="h-full group">
        <div className="flex flex-col items-start space-y-4 h-full">
          {/* Icon with gradient background */}
          <motion.div
            className="relative p-3 rounded-xl overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${feature.gradientFrom}, ${feature.gradientTo})`
            }}
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <motion.div
              className="text-white relative z-10"
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {feature.icon}
            </motion.div>
            
            {/* Animated glow effect */}
            <motion.div
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-30"
              style={{
                background: `radial-gradient(circle at center, ${feature.gradientFrom}, transparent 70%)`
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0, 0.3, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <motion.h3 
              className="text-xl font-semibold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r"
              style={{
                '--tw-gradient-from': feature.gradientFrom,
                '--tw-gradient-to': feature.gradientTo
              } as React.CSSProperties}
              whileHover={{
                backgroundImage: `linear-gradient(135deg, ${feature.gradientFrom}, ${feature.gradientTo})`
              }}
              transition={{ duration: 0.3 }}
            >
              {feature.title}
            </motion.h3>
            
            <motion.p 
              className="text-gray-300 leading-relaxed text-sm sm:text-base"
              initial={{ opacity: 0.8 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {feature.description}
            </motion.p>
          </div>

          {/* Subtle bottom accent */}
          <motion.div
            className="w-full h-px bg-gradient-to-r opacity-20 group-hover:opacity-40"
            style={{
              backgroundImage: `linear-gradient(90deg, ${feature.gradientFrom}, ${feature.gradientTo})`
            }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
          />
        </div>
      </FeatureCard>
    </motion.div>
  );
};

// Main FeaturesMinimal component
export const FeaturesMinimal: React.FC = () => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-700/20 via-transparent to-transparent" />
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, -30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 40, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Section header with scroll reveal */}
        <ScrollReveal direction="up" delay={0.1} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-sm font-medium text-orange-400"
              whileHover={{ scale: 1.05, borderColor: 'rgba(255, 107, 53, 0.3)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-2 h-2 bg-orange-400 rounded-full mr-2"
              />
              Core Capabilities
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent leading-tight">
              Essential Features
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Maximum Impact
              </span>
            </h2>
            
            <p className="max-w-2xl mx-auto text-lg text-gray-300 leading-relaxed">
              Streamlined feature set focusing on the most critical development workflows. 
              Every capability designed for maximum developer productivity.
            </p>
          </motion.div>
        </ScrollReveal>

        {/* Features grid with staggered animations */}
        <ScrollRevealStagger stagger={0.2} delay={0.3} className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <FeatureCardItem 
                key={feature.id} 
                feature={feature} 
                index={index}
              />
            ))}
          </div>
        </ScrollRevealStagger>

        {/* Bottom accent */}
        <ScrollReveal direction="up" delay={0.8} className="mt-16 text-center">
          <motion.div
            className="inline-flex items-center text-sm text-gray-400"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-4 h-4 border border-orange-400/30 border-t-orange-400 rounded-full mr-2"
            />
            Optimized for performance and developer experience
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default FeaturesMinimal;