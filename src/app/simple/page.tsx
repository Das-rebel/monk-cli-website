/**
 * Simple Page - Progressive component loading to identify issues
 */

'use client';

import React, { useState } from 'react';

// Simple components for testing
const SimpleHero = () => (
  <section className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
    <div className="text-center">
      <h1 className="text-6xl font-bold mb-6">MONK CLI</h1>
      <p className="text-xl text-slate-300 mb-8">AI-Powered Development CLI</p>
      <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors">
        Get Started
      </button>
    </div>
  </section>
);

const SimpleFeatures = () => (
  <section className="py-16 bg-slate-900 text-white">
    <div className="max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-12">Core Features</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: 'Smart Analysis', desc: 'Deep code analysis with AI insights' },
          { title: 'Test Generation', desc: 'Automated test suite creation' },
          { title: 'Zero Downtime', desc: 'Advanced deployment strategies' }
        ].map((feature, i) => (
          <div key={i} className="p-6 bg-slate-800 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
            <p className="text-slate-300">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SimpleStats = () => (
  <section className="py-16 bg-slate-950 text-white">
    <div className="max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-4xl font-bold mb-12">Trusted by Developers</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { value: '15K+', label: 'Developers' },
          { value: '98%', label: 'Success Rate' },
          { value: '220ms', label: 'Response Time' },
          { value: '50+', label: 'AI Models' }
        ].map((stat, i) => (
          <div key={i} className="p-4">
            <div className="text-3xl font-bold text-cyan-400 mb-2">{stat.value}</div>
            <div className="text-slate-300">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default function SimplePage() {
  const [loadedSections, setLoadedSections] = useState(1);
  
  const loadNextSection = () => {
    setLoadedSections(prev => Math.min(prev + 1, 3));
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Always load hero */}
      <SimpleHero />
      
      {/* Progressive loading controls */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-slate-800 p-4 rounded-lg text-white">
          <p className="text-sm mb-2">Sections loaded: {loadedSections}/3</p>
          <button 
            onClick={loadNextSection}
            disabled={loadedSections >= 3}
            className="bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 text-white px-4 py-2 rounded text-sm transition-colors"
          >
            Load Next Section
          </button>
        </div>
      </div>
      
      {/* Conditional section loading */}
      {loadedSections >= 2 && <SimpleFeatures />}
      {loadedSections >= 3 && <SimpleStats />}
      
      <div className="p-8 text-center">
        <a 
          href="/" 
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Full Site
        </a>
      </div>
    </div>
  );
}