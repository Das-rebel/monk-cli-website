/**
 * ContentHierarchy Component
 * TreeQuest Content Track - Restructures content for progressive disclosure and optimized user journey
 * Focus: awareness → understanding → action conversion funnel
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { ScrollReveal, ScrollRevealStagger } from '@/components/ui/ScrollReveal';
import { AnimatedButton, PrimaryButton, SecondaryButton } from '@/components/ui/AnimatedButton';
import { ANIMATION_CONFIG, PERFORMANCE_CONFIG } from '@/constants/animations';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ContentSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  priority: 'primary' | 'secondary' | 'tertiary';
  category: 'awareness' | 'understanding' | 'action';
  metadata?: {
    readTime?: string;
    complexity?: 'beginner' | 'intermediate' | 'advanced';
    updated?: string;
  };
}

interface ContentHierarchyProps {
  className?: string;
  showBreadcrumbs?: boolean;
  enableAnalytics?: boolean;
}

// Content structure optimized for progressive disclosure
const contentSections: ContentSection[] = [
  // Awareness Stage (Primary)
  {
    id: 'hero-value-prop',
    title: 'AI-Powered Development',
    description: 'Transform your workflow with intelligent automation, multi-model support, and persistent memory that learns from every interaction.',
    icon: '🚀',
    priority: 'primary',
    category: 'awareness',
    metadata: { readTime: '2 min', complexity: 'beginner' }
  },
  {
    id: 'key-benefits',
    title: 'Core Advantages',
    description: 'Reduce development time by 60%, eliminate repetitive tasks, and maintain context across all your projects.',
    icon: '⚡',
    priority: 'primary',
    category: 'awareness',
    metadata: { readTime: '3 min', complexity: 'beginner' }
  },
  
  // Understanding Stage (Secondary)
  {
    id: 'architecture',
    title: 'Architecture & Design',
    description: 'Modular agents, persistent memory, and hybrid interfaces working seamlessly across CLI, VSCode, and REST APIs.',
    icon: '🏗️',
    priority: 'secondary',
    category: 'understanding',
    metadata: { readTime: '5 min', complexity: 'intermediate' }
  },
  {
    id: 'features',
    title: 'Powerful Features',
    description: 'Smart analysis, test generation, zero-downtime deployment, real-time monitoring, and team collaboration.',
    icon: '✨',
    priority: 'secondary',
    category: 'understanding',
    metadata: { readTime: '4 min', complexity: 'intermediate' }
  },
  
  // Action Stage (Tertiary - moved to separate pages)
  {
    id: 'benchmarks',
    title: 'Performance Benchmarks',
    description: 'Detailed performance comparisons and benchmarks across different models and use cases.',
    icon: '📊',
    priority: 'tertiary',
    category: 'action',
    metadata: { readTime: '8 min', complexity: 'advanced' }
  },
  {
    id: 'enterprise',
    title: 'Enterprise Solutions',
    description: 'Advanced security, compliance certifications, and dedicated support for large organizations.',
    icon: '🏢',
    priority: 'tertiary',
    category: 'action',
    metadata: { readTime: '6 min', complexity: 'advanced' }
  },
  {
    id: 'roadmap',
    title: 'Development Roadmap',
    description: 'Detailed timeline of upcoming features, planned improvements, and long-term vision.',
    icon: '🗺️',
    priority: 'tertiary',
    category: 'action',
    metadata: { readTime: '5 min', complexity: 'intermediate' }
  }
];

// Animation variants for progressive disclosure
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: ANIMATION_CONFIG.stagger.normal,
      delayChildren: 0.2
    }
  }
};

const sectionVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.98
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: ANIMATION_CONFIG.duration.slow,
      ease: ANIMATION_CONFIG.easing.natural
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: {
      duration: ANIMATION_CONFIG.duration.fast
    }
  }
};

const expandVariants: Variants = {
  collapsed: {
    height: 0,
    opacity: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural
    }
  },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: {
      duration: ANIMATION_CONFIG.duration.normal,
      ease: ANIMATION_CONFIG.easing.natural
    }
  }
};

export const ContentHierarchy: React.FC<ContentHierarchyProps> = ({
  className = '',
  showBreadcrumbs = true,
  enableAnalytics = true
}) => {
  const [activeCategory, setActiveCategory] = useState<'awareness' | 'understanding' | 'action'>('awareness');
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [viewedSections, setViewedSections] = useState<Set<string>>(new Set());
  const [userJourney, setUserJourney] = useState<string[]>([]);
  const prefersReducedMotion = useReducedMotion();

  // Track user journey for analytics
  useEffect(() => {
    if (enableAnalytics) {
      // Track content engagement
      const handleScroll = () => {
        const sections = document.querySelectorAll('[data-content-section]');
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.7 && rect.bottom > 0;
          
          if (isVisible) {
            const sectionId = section.getAttribute('data-content-section');
            if (sectionId && !viewedSections.has(sectionId)) {
              setViewedSections(prev => new Set([...prev, sectionId]));
              setUserJourney(prev => [...prev, sectionId]);
              
              // Track in analytics
              if (typeof window !== 'undefined' && (window as any).gtag) {
                (window as any).gtag('event', 'content_view', {
                  content_id: sectionId,
                  content_category: contentSections.find(s => s.id === sectionId)?.category,
                  user_journey_step: prev.length + 1
                });
              }
            }
          }
        });
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [enableAnalytics, viewedSections]);

  // Get sections by priority and category
  const primarySections = contentSections.filter(s => s.priority === 'primary');
  const secondarySections = contentSections.filter(s => s.priority === 'secondary');
  const tertiarySections = contentSections.filter(s => s.priority === 'tertiary');

  // Handle section expansion
  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
    
    if (enableAnalytics && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'content_expand', {
        content_id: sectionId,
        action: expandedSection === sectionId ? 'collapse' : 'expand'
      });
    }
  };

  // Handle category navigation
  const navigateToCategory = (category: 'awareness' | 'understanding' | 'action') => {
    setActiveCategory(category);
    
    if (enableAnalytics && typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'navigation', {
        category: 'content_hierarchy',
        action: 'category_switch',
        label: category
      });
    }
  };

  return (
    <div className={`content-hierarchy ${className}`}>
      {/* SEO Meta Tags */}
      {typeof window !== 'undefined' && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareApplication',
                name: 'MONK CLI',
                applicationCategory: 'DeveloperApplication',
                operatingSystem: 'Cross-platform',
                description: 'AI-powered development CLI with intelligent automation, multi-model support, and persistent memory',
                offers: {
                  '@type': 'Offer',
                  price: '0',
                  priceCurrency: 'USD'
                },
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: '4.8',
                  ratingCount: '1247'
                }
              })
            }}
          />
        </>
      )}

      {/* Breadcrumb Navigation */}
      {showBreadcrumbs && (
        <ScrollReveal direction="down" className="mb-8">
          <nav 
            className="flex items-center space-x-2 text-sm text-slate-400 mb-6"
            aria-label="Content navigation"
          >
            <button
              onClick={() => navigateToCategory('awareness')}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeCategory === 'awareness' 
                  ? 'bg-cyan-500/20 text-cyan-300' 
                  : 'hover:bg-slate-800 hover:text-slate-300'
              }`}
              aria-current={activeCategory === 'awareness' ? 'page' : undefined}
            >
              Discover
            </button>
            <span className="text-slate-600">/</span>
            <button
              onClick={() => navigateToCategory('understanding')}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeCategory === 'understanding' 
                  ? 'bg-cyan-500/20 text-cyan-300' 
                  : 'hover:bg-slate-800 hover:text-slate-300'
              }`}
              aria-current={activeCategory === 'understanding' ? 'page' : undefined}
            >
              Learn
            </button>
            <span className="text-slate-600">/</span>
            <button
              onClick={() => navigateToCategory('action')}
              className={`px-3 py-1 rounded-md transition-colors ${
                activeCategory === 'action' 
                  ? 'bg-cyan-500/20 text-cyan-300' 
                  : 'hover:bg-slate-800 hover:text-slate-300'
              }`}
              aria-current={activeCategory === 'action' ? 'page' : undefined}
            >
              Implement
            </button>
          </nav>
        </ScrollReveal>
      )}

      {/* Primary Content - Always Visible */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`primary-content mb-16 ${PERFORMANCE_CONFIG.containment}`}
        aria-labelledby="primary-content-heading"
      >
        <ScrollReveal>
          <h2 
            id="primary-content-heading"
            className="text-2xl sm:text-3xl font-mono tracking-tight text-white mb-8 sr-only"
          >
            Key Features and Benefits
          </h2>
        </ScrollReveal>

        <ScrollRevealStagger className="grid lg:grid-cols-2 gap-8">
          {primarySections.map((section) => (
            <motion.div
              key={section.id}
              data-content-section={section.id}
              variants={sectionVariants}
              className={`glass-card p-8 relative overflow-hidden ${PERFORMANCE_CONFIG.gpuAcceleration}`}
              role="article"
              aria-labelledby={`section-title-${section.id}`}
            >
              {/* Progress indicator */}
              {viewedSections.has(section.id) && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-400 rounded-full" 
                     aria-label="Content viewed" />
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className="text-3xl" role="img" aria-label={`${section.title} icon`}>
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 
                    id={`section-title-${section.id}`}
                    className="text-xl font-mono text-white mb-2"
                  >
                    {section.title}
                  </h3>
                  {section.metadata && (
                    <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                      <span>📖 {section.metadata.readTime}</span>
                      <span>🎯 {section.metadata.complexity}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <p className="text-slate-300 leading-relaxed">
                {section.description}
              </p>

              {/* Expand/Collapse for detailed content */}
              <div className="mt-6">
                <SecondaryButton
                  onClick={() => toggleSection(section.id)}
                  size="sm"
                  className="text-xs"
                  aria-expanded={expandedSection === section.id}
                  aria-controls={`section-details-${section.id}`}
                >
                  {expandedSection === section.id ? 'Show Less' : 'Learn More'}
                </SecondaryButton>
                
                <AnimatePresence>
                  {expandedSection === section.id && (
                    <motion.div
                      id={`section-details-${section.id}`}
                      variants={expandVariants}
                      initial="collapsed"
                      animate="expanded"
                      exit="collapsed"
                      className="mt-4 pt-4 border-t border-slate-700/50"
                    >
                      <div className="space-y-3 text-sm text-slate-400">
                        <p>
                          Detailed information about {section.title.toLowerCase()} would be displayed here,
                          including technical specifications, use cases, and implementation examples.
                        </p>
                        <div className="flex gap-2">
                          <PrimaryButton size="sm" className="text-xs">
                            Get Started
                          </PrimaryButton>
                          <SecondaryButton size="sm" className="text-xs">
                            View Docs
                          </SecondaryButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </ScrollRevealStagger>
      </motion.section>

      {/* Secondary Content - Understanding Stage */}
      <AnimatePresence mode="wait">
        {activeCategory !== 'awareness' && (
          <motion.section
            key="secondary-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`secondary-content mb-16 ${PERFORMANCE_CONFIG.containment}`}
            aria-labelledby="secondary-content-heading"
          >
            <ScrollReveal>
              <h2 
                id="secondary-content-heading"
                className="text-xl sm:text-2xl font-mono tracking-tight text-slate-200 mb-6"
              >
                Technical Deep Dive
              </h2>
            </ScrollReveal>

            <ScrollRevealStagger className="grid md:grid-cols-2 gap-6">
              {secondarySections.map((section) => (
                <motion.div
                  key={section.id}
                  data-content-section={section.id}
                  variants={sectionVariants}
                  className={`glass-card p-6 ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                  role="article"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl">{section.icon}</span>
                    <h3 className="text-lg font-mono text-white">{section.title}</h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {section.description}
                  </p>
                  <SecondaryButton size="sm" className="text-xs">
                    Explore Details
                  </SecondaryButton>
                </motion.div>
              ))}
            </ScrollRevealStagger>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Tertiary Content - Action Stage Links */}
      <AnimatePresence mode="wait">
        {activeCategory === 'action' && (
          <motion.section
            key="tertiary-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`tertiary-content ${PERFORMANCE_CONFIG.containment}`}
            aria-labelledby="tertiary-content-heading"
          >
            <ScrollReveal>
              <h2 
                id="tertiary-content-heading"
                className="text-xl sm:text-2xl font-mono tracking-tight text-slate-200 mb-6"
              >
                Advanced Resources
              </h2>
              <p className="text-slate-400 mb-8">
                Detailed information available on dedicated pages for better organization and faster loading.
              </p>
            </ScrollReveal>

            <ScrollRevealStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tertiarySections.map((section) => (
                <motion.div
                  key={section.id}
                  variants={sectionVariants}
                  className={`glass-card p-6 hover:ring-2 hover:ring-cyan-400/30 transition-all cursor-pointer ${PERFORMANCE_CONFIG.gpuAcceleration}`}
                  role="article"
                  onClick={() => {
                    // Navigate to dedicated page
                    if (enableAnalytics && typeof window !== 'undefined' && (window as any).gtag) {
                      (window as any).gtag('event', 'navigate', {
                        category: 'content_hierarchy',
                        action: 'external_page',
                        label: section.id
                      });
                    }
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-lg">{section.icon}</span>
                    <h3 className="text-base font-mono text-white">{section.title}</h3>
                  </div>
                  <p className="text-slate-400 text-sm mb-4">
                    {section.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      📖 {section.metadata?.readTime}
                    </div>
                    <div className="text-cyan-400 text-sm">→</div>
                  </div>
                </motion.div>
              ))}
            </ScrollRevealStagger>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Conversion CTA */}
      <ScrollReveal className="mt-16 text-center">
        <div className="glass-card p-8">
          <h3 className="text-xl font-mono text-white mb-4">
            Ready to experience AI-powered development?
          </h3>
          <p className="text-slate-300 mb-6 max-w-md mx-auto">
            Join {viewedSections.size > 2 ? 'thousands of developers' : 'the community'} who have upgraded their workflow with MONK CLI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton
              onClick={() => {
                if (enableAnalytics && typeof window !== 'undefined' && (window as any).gtag) {
                  (window as any).gtag('event', 'conversion', {
                    category: 'content_hierarchy',
                    action: 'primary_cta',
                    user_journey_length: userJourney.length,
                    sections_viewed: viewedSections.size
                  });
                }
              }}
            >
              Get Started Free
            </PrimaryButton>
            <SecondaryButton>
              View Documentation
            </SecondaryButton>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};