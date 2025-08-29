/**
 * Main Page - TreeQuest Integration
 * Integrates all three tracks: Animation, Architecture, and Content
 */

import React from 'react';
import { NavigationSimplified } from '@/components/layout/NavigationSimplified';
import { HeroOptimized } from '@/components/sections/HeroOptimized';
import { FeaturesMinimal } from '@/components/sections/FeaturesMinimal';
import { SocialProof } from '@/components/sections/SocialProof';
import { ContentHierarchy } from '@/components/sections/ContentHierarchy';
import { MobileOptimized } from '@/components/layout/MobileOptimized';

export default function Home() {
  return (
    <MobileOptimized>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        
        {/* Navigation - Architecture Track */}
        <NavigationSimplified />
        
        {/* Main Content */}
        <main>
          {/* Hero Section - Architecture Track */}
          <HeroOptimized />
          
          {/* Social Proof - Content Track */}
          <SocialProof />
          
          {/* Features Section - Architecture Track */}  
          <FeaturesMinimal />
          
          {/* Content Hierarchy - Content Track */}
          <ContentHierarchy />
          
          {/* Call to Action Section */}
          <section className="border-t border-white/10 py-16 sm:py-24">
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl sm:text-4xl font-mono tracking-tight text-white mb-6">
                Ready to transform your workflow?
              </h2>
              <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto">
                Join thousands of developers who have upgraded to AI-powered development 
                with MONK CLI's intelligent automation and persistent memory.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://github.com/" 
                  target="_blank" 
                  rel="noopener"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 text-lg font-medium hover:from-cyan-400 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="text-xl">💻</span>
                  Get Started Now
                </a>
                <a 
                  href="#/docs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-8 py-4 text-lg text-slate-200 border border-white/10 hover:bg-slate-800 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-300/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="text-xl">📚</span>
                  View Documentation
                </a>
              </div>
            </div>
          </section>
        </main>
        
        {/* Footer */}
        <footer className="border-t border-white/10 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">M</span>
                </div>
                <span className="font-mono text-sm text-slate-300">MONK CLI</span>
              </div>
              
              <div className="flex items-center gap-6 text-sm text-slate-400">
                <a href="#/privacy" className="hover:text-slate-200 transition-colors">Privacy</a>
                <a href="#/terms" className="hover:text-slate-200 transition-colors">Terms</a>
                <a href="https://github.com/" target="_blank" rel="noopener" className="hover:text-slate-200 transition-colors">
                  GitHub
                </a>
                <a href="#/support" className="hover:text-slate-200 transition-colors">Support</a>
              </div>
              
              <div className="text-sm text-slate-400">
                Built with TreeQuest AI acceleration
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MobileOptimized>
  );
}