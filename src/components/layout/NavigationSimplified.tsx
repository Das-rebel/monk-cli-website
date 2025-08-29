/**
 * NavigationSimplified Component
 * TreeQuest Architecture Track - Streamlined navigation with 4 primary items
 * Features: Mobile hamburger menu, sticky header, smooth animations
 */

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Disclosure } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { AnimatedButton } from '@/components/ui/AnimatedButton';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';

// TypeScript interfaces
interface NavigationItem {
  name: string;
  href: string;
  icon?: string;
}

interface SignInOption {
  name: string;
  href: string;
  icon: string;
}

interface NavigationSimplifiedProps {
  className?: string;
  onNavigate?: (href: string) => void;
}

// Navigation data
const navigation: NavigationItem[] = [
  { name: 'Features', href: '#features', icon: '✨' },
  { name: 'Demo', href: '#demo', icon: '🚀' },
  { name: 'Docs', href: '#docs', icon: '📖' },
  { name: 'GitHub', href: 'https://github.com/monk-cli', icon: '🐙' }
];

const signInOptions: SignInOption[] = [
  { name: 'Continue with Google', href: '/auth/google', icon: '📧' },
  { name: 'Continue with GitHub', href: '/auth/github', icon: '🐙' }
];

// Animation variants
const headerVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: -20,
    backdropFilter: 'blur(0px)'
  },
  visible: { 
    opacity: 1, 
    y: 0,
    backdropFilter: 'blur(12px)',
    transition: {
      duration: ANIMATION_CONFIG.duration.slow,
      ease: ANIMATION_CONFIG.easing.natural,
      staggerChildren: ANIMATION_CONFIG.stagger.normal,
      delayChildren: 0.1
    }
  }
};

const logoVariants: Variants = {
  hidden: { 
    opacity: 0, 
    scale: 0.8,
    rotate: -10
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    rotate: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.hero,
      ease: ANIMATION_CONFIG.easing.spring
    }
  },
  hover: {
    scale: 1.05,
    rotate: 5,
    transition: ANIMATION_CONFIG.easing.spring
  }
};

const navItemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: -10 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural
    }
  },
  hover: {
    y: -2,
    transition: {
      duration: ANIMATION_CONFIG.duration.fast,
      ease: ANIMATION_CONFIG.easing.smooth
    }
  }
};

const mobileMenuVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -20
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural,
      staggerChildren: ANIMATION_CONFIG.stagger.fast,
      delayChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -20,
    transition: {
      duration: ANIMATION_CONFIG.duration.fast,
      ease: ANIMATION_CONFIG.easing.smooth
    }
  }
};

const mobileItemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    x: -20 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural
    }
  }
};

const hamburgerVariants: Variants = {
  closed: {
    rotate: 0,
    transition: { duration: 0.3 }
  },
  open: {
    rotate: 180,
    transition: { duration: 0.3 }
  }
};

const dropdownVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -10
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.fast,
      ease: ANIMATION_CONFIG.easing.natural,
      staggerChildren: 0.05
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -10,
    transition: {
      duration: ANIMATION_CONFIG.duration.fast,
      ease: ANIMATION_CONFIG.easing.smooth
    }
  }
};

export const NavigationSimplified: React.FC<NavigationSimplifiedProps> = ({
  className = '',
  onNavigate
}) => {
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleNavigation = (href: string) => {
    if (onNavigate) {
      onNavigate(href);
    } else {
      if (href.startsWith('http')) {
        window.open(href, '_blank', 'noopener');
      } else {
        window.location.href = href;
      }
    }
  };

  const handleSignInToggle = () => {
    setIsSignInOpen(!isSignInOpen);
  };

  if (prefersReducedMotion) {
    return (
      <header className={`sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-white/10 ${className}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a 
              href="#" 
              className="flex items-center gap-3"
              onClick={(e) => {
                e.preventDefault();
                handleNavigation('#');
              }}
            >
              <div className="h-8 w-8 rounded-md bg-gradient-to-br from-cyan-400 to-blue-500 ring-1 ring-white/10 flex items-center justify-center">
                <span className="text-white text-lg font-bold">M</span>
              </div>
              <span className="font-mono text-base tracking-tight text-slate-200 font-semibold">
                MONK CLI
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.href);
                  }}
                  className="text-sm font-medium text-slate-300 hover:text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-md px-2 py-1"
                  aria-label={`Navigate to ${item.name}`}
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Sign In Dropdown */}
              <div className="relative">
                <button
                  onClick={handleSignInToggle}
                  className="inline-flex items-center gap-2 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 px-3 py-2 text-sm ring-1 ring-white/10 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                  aria-label="Sign in options"
                  aria-expanded={isSignInOpen}
                >
                  <span className="text-slate-300">👤</span>
                  <span className="hidden sm:inline">Sign in</span>
                </button>
                
                {isSignInOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-lg bg-slate-900/95 ring-1 ring-white/10 p-2 backdrop-blur">
                    {signInOptions.map((option) => (
                      <a
                        key={option.name}
                        href={option.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavigation(option.href);
                          setIsSignInOpen(false);
                        }}
                        className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-white/5 transition"
                      >
                        <span className="text-emerald-300">{option.icon}</span>
                        {option.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* GitHub Star Button */}
              <AnimatedButton
                variant="ghost"
                size="sm"
                onClick={() => handleNavigation('https://github.com/monk-cli')}
                className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/30"
              >
                <span className="text-cyan-300">⭐</span>
                <span className="hidden sm:inline">Star</span>
              </AnimatedButton>

              {/* Mobile Menu Toggle */}
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50">
                      <span className="sr-only">Open main menu</span>
                      {open ? (
                        <XMarkIcon className="h-5 w-5 text-slate-200" aria-hidden="true" />
                      ) : (
                        <Bars3Icon className="h-5 w-5 text-slate-200" aria-hidden="true" />
                      )}
                    </Disclosure.Button>

                    <Disclosure.Panel className="md:hidden absolute inset-x-0 top-full bg-slate-900/95 backdrop-blur-md border-b border-white/10 p-4">
                      <div className="space-y-2">
                        {navigation.map((item) => (
                          <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleNavigation(item.href);
                            }}
                            className="flex items-center gap-3 px-3 py-2 text-base font-medium text-slate-200 hover:bg-white/5 rounded-md transition"
                            style={{ minHeight: '44px' }}
                          >
                            <span className="text-cyan-300">{item.icon}</span>
                            {item.name}
                          </a>
                        ))}
                      </div>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <ScrollReveal direction="down" className={className}>
      <motion.header 
        className="sticky top-0 z-50 backdrop-blur-md supports-[backdrop-filter]:bg-slate-950/80 border-b border-white/10"
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        style={{
          WebkitBackdropFilter: 'blur(12px)',
          backdropFilter: 'blur(12px)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Animated Logo */}
            <motion.a 
              href="#" 
              className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-lg"
              variants={logoVariants}
              whileHover="hover"
              onClick={(e) => {
                e.preventDefault();
                handleNavigation('#');
              }}
              aria-label="MONK CLI Home"
            >
              <div className={`h-8 w-8 rounded-md bg-gradient-to-br from-cyan-400 to-blue-500 ring-1 ring-white/10 flex items-center justify-center ${PERFORMANCE_CONFIG.gpuAcceleration}`}>
                <span className="text-white text-lg font-bold">M</span>
              </div>
              <span className="font-mono text-base tracking-tight text-slate-200 font-semibold">
                MONK CLI
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Main navigation">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  variants={navItemVariants}
                  whileHover="hover"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigation(item.href);
                  }}
                  className={`text-sm font-medium text-slate-300 hover:text-slate-100 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-slate-950 rounded-md px-2 py-1 ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                  style={{ 
                    '--animation-delay': `${index * 0.1}s` 
                  } as React.CSSProperties}
                  aria-label={`Navigate to ${item.name}`}
                >
                  {item.name}
                </motion.a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              {/* Animated Sign In Dropdown */}
              <div className="relative">
                <motion.button
                  onClick={handleSignInToggle}
                  variants={navItemVariants}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`inline-flex items-center gap-2 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 px-3 py-2 text-sm ring-1 ring-white/10 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50 ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                  aria-label="Sign in options"
                  aria-expanded={isSignInOpen}
                  aria-haspopup="true"
                >
                  <span className="text-slate-300">👤</span>
                  <span className="hidden sm:inline">Sign in</span>
                </motion.button>
                
                <AnimatePresence>
                  {isSignInOpen && (
                    <motion.div 
                      className={`absolute right-0 mt-2 w-56 rounded-lg bg-slate-900/95 ring-1 ring-white/10 p-2 backdrop-blur ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      role="menu"
                      aria-label="Sign in options"
                    >
                      {signInOptions.map((option) => (
                        <motion.a
                          key={option.name}
                          href={option.href}
                          variants={mobileItemVariants}
                          onClick={(e) => {
                            e.preventDefault();
                            handleNavigation(option.href);
                            setIsSignInOpen(false);
                          }}
                          className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                          role="menuitem"
                        >
                          <span className="text-emerald-300">{option.icon}</span>
                          {option.name}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* GitHub Star Button */}
              <motion.div
                variants={navItemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatedButton
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigation('https://github.com/monk-cli')}
                  className="bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/30"
                  aria-label="Star MONK CLI on GitHub"
                >
                  <span className="text-cyan-300">⭐</span>
                  <span className="hidden sm:inline">Star</span>
                </AnimatedButton>
              </motion.div>

              {/* Mobile Menu with Headless UI */}
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button 
                      as={motion.button}
                      className={`md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50 ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                      variants={hamburgerVariants}
                      animate={open ? "open" : "closed"}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      aria-label={open ? "Close menu" : "Open menu"}
                    >
                      <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                      <AnimatePresence mode="wait">
                        {open ? (
                          <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <XMarkIcon className="h-5 w-5 text-slate-200" aria-hidden="true" />
                          </motion.div>
                        ) : (
                          <motion.div
                            key="menu"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Bars3Icon className="h-5 w-5 text-slate-200" aria-hidden="true" />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Disclosure.Button>

                    <AnimatePresence>
                      {open && (
                        <Disclosure.Panel
                          static
                          as={motion.div}
                          className={`md:hidden fixed inset-0 top-[77px] z-40 ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                          variants={mobileMenuVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                        >
                          {/* Backdrop */}
                          <motion.div 
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          />
                          
                          {/* Menu Content */}
                          <motion.div 
                            className={`absolute inset-x-4 top-4 rounded-2xl bg-slate-900/95 ring-1 ring-white/10 p-6 backdrop-blur-md ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                            variants={mobileMenuVariants}
                          >
                            <div className="space-y-1">
                              {navigation.map((item) => (
                                <motion.a
                                  key={item.name}
                                  href={item.href}
                                  variants={mobileItemVariants}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleNavigation(item.href);
                                  }}
                                  className="flex items-center gap-3 px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/5 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
                                  style={{ 
                                    minHeight: '44px',
                                    touchAction: 'manipulation' 
                                  }}
                                  whileHover={{ x: 4 }}
                                  whileTap={{ scale: 0.98 }}
                                >
                                  <span className="text-cyan-300 text-lg">{item.icon}</span>
                                  {item.name}
                                </motion.a>
                              ))}
                            </div>
                          </motion.div>
                        </Disclosure.Panel>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </Disclosure>
            </div>
          </div>
        </div>
      </motion.header>
    </ScrollReveal>
  );
};

export default NavigationSimplified;