'use client';

import React from 'react';
import { motion } from 'framer-motion';
import InteractiveCLI from './InteractiveCLI';
import CallToAction from './CallToAction';

const HeroSection: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const performanceMetrics = [
    { label: "Faster than Cursor", value: "+12.3 points", color: "text-green-400" },
    { label: "Faster than Continue", value: "+14.5 points", color: "text-green-400" },
    { label: "Faster than GitHub Copilot", value: "+15.0 points", color: "text-green-400" },
    { label: "Enterprise Ready", value: "99.9% uptime", color: "text-blue-400" }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-hero min-h-screen flex items-center">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/30 via-transparent to-primary-800/20" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Hero Content */}
          <motion.div 
            className="space-y-8"
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            {/* Badge */}
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 glass glass-hover backdrop-blur-md ring-1 ring-white/10"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse gpu-accelerated" />
              <span className="text-sm font-medium text-white/90">TreeQuest Orchestration Active</span>
            </motion.div>

            {/* Main Headlines */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                <span className="block">MONK CLI</span>
                <span className="block text-gradient-primary bg-gradient-to-r from-primary-300 to-primary-100 bg-clip-text text-transparent">
                  TreeQuest
                </span>
                <span className="block text-3xl sm:text-4xl lg:text-5xl font-semibold text-white/90">
                  Orchestration
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div variants={fadeInUp} className="space-y-3">
              <p className="text-lg sm:text-xl text-white/80 font-mono">
                {`// Next-generation AI orchestration platform`}
              </p>
              <p className="text-xl sm:text-2xl text-white/90 max-w-2xl leading-relaxed">
                Professional AI-powered CLI that orchestrates specialized agents for 
                <span className="text-primary-200 font-semibold"> enterprise-grade development workflows</span>
              </p>
            </motion.div>

            {/* Performance Metrics */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4">
              {performanceMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
                  className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10 glass glass-hover backdrop-blur-md ring-1 ring-white/10"
                >
                  <div className={`text-sm font-semibold ${metric.color}`}>
                    {metric.value}
                  </div>
                  <div className="text-xs text-white/70">
                    {metric.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={fadeInUp}>
              <CallToAction />
            </motion.div>

            {/* Social Proof */}
            <motion.div 
              variants={fadeInUp}
              className="flex items-center gap-6 text-sm text-white/60"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 bg-gradient-primary rounded-full border-2 border-white/20 flex items-center justify-center text-xs font-bold text-white"
                    >
                      {i}
                    </div>
                  ))}
                </div>
                <span>1000+ developers</span>
              </div>
              <div className="h-4 w-px bg-white/20 glass glass-hover backdrop-blur-md ring-1 ring-white/10" />
              <div>Enterprise trusted</div>
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive CLI Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <InteractiveCLI />
            
            {/* Floating performance badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2, duration: 0.6 }}
              className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-2 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shadow-lg border border-green-400/20"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-200 rounded-full animate-pulse gpu-accelerated" />
                90.0/100 Performance Score
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/40"
        >
          <span className="text-xs mb-2 font-mono">scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [2, 6, 2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1 h-3 bg-white/40 rounded-full mt-2 glass glass-hover backdrop-blur-md ring-1 ring-white/10"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;