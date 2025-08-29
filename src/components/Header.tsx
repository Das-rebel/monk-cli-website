'use client';

import React from 'react';

const Header: React.FC = () => {
  return (
    <header 
      className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/10 animate-fade-in" 
      style={{ '--a-delay': '0.05s' } as React.CSSProperties}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <a href="#/home" className="flex items-center gap-3 animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
          <div className="h-8 w-8 rounded-md bg-slate-900 ring-1 ring-white/10 flex items-center justify-center hover-lift">
            {/* Aperture icon placeholder - will be replaced with actual icon */}
            <div className="h-4 w-4 text-cyan-400">⚡</div>
          </div>
          <span className="font-mono text-sm sm:text-base tracking-tight text-slate-200">MONK CLI</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 stagger">
          <a href="#features" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Features</a>
          <a href="#models" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Models</a>
          <a href="#architecture" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Architecture</a>
          <a href="#benchmarks" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Benchmarks</a>
          <a href="#/flowchart" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Flowchart</a>
          <a href="#/treequest" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">TreeQuest</a>
          <a href="#roadmap" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Roadmap</a>
          <a href="#enterprise" className="text-sm text-slate-300 hover:text-slate-100 transition-colors animate-slide-up hover-lift">Enterprise</a>
        </nav>

        <div className="flex items-center gap-3 stagger" style={{ '--a-delay': '0.6s' } as React.CSSProperties}>
          <details className="relative animate-slide-up">
            <summary className="list-none inline-flex items-center gap-2 rounded-md bg-white/5 hover:bg-white/10 text-slate-200 px-3 py-2 text-sm ring-1 ring-white/10 transition cursor-pointer hover-lift glass">
              <div className="h-4 w-4">👤</div>
              <span className="hidden sm:inline">Sign in</span>
            </summary>
            <div className="absolute right-0 mt-2 w-56 rounded-lg bg-slate-900/95 ring-1 ring-white/10 p-2 backdrop-blur glass animate-slide-up">
              <a href="/auth/google" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-white/5 transition hover-lift">
                <div className="h-4 w-4 text-emerald-300">📧</div>
                Continue with Google
              </a>
              <a href="/auth/github" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-200 hover:bg-white/5 transition hover-lift">
                <div className="h-4 w-4 text-slate-200">🐙</div>
                Continue with GitHub
              </a>
            </div>
          </details>

          <a 
            href="https://github.com/" 
            target="_blank" 
            rel="noopener" 
            className="inline-flex items-center gap-2 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 px-3 py-2 text-sm ring-1 ring-cyan-400/30 transition-colors animate-slide-up hover-lift hover-glow"
          >
            <div className="h-4 w-4">🐙</div>
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Mobile improved hamburger */}
          <details className="md:hidden animate-slide-up" id="mobileMenu">
            <summary 
              className="list-none inline-flex items-center justify-center p-2 rounded-md hover:bg-white/5 transition cursor-pointer hover-lift glass" 
              aria-label="Open menu"
            >
              <div className="h-5 w-5 text-slate-200 hamburger-icon">☰</div>
              <div className="h-5 w-5 text-slate-200 close-icon">✕</div>
            </summary>
            <div className="fixed inset-0 z-50 animate-fade-in">
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
              <div className="absolute right-3 top-3 w-[88vw] max-w-sm rounded-2xl bg-slate-900/95 ring-1 ring-white/10 p-3 glass animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
                <div className="px-2 py-2 animate-fade-in" style={{ '--a-delay': '0.2s' } as React.CSSProperties}>
                  <div className="text-xs uppercase tracking-wide text-slate-400">Navigation</div>
                </div>
                <div className="grid gap-1 p-1 stagger" style={{ '--a-delay': '0.3s' } as React.CSSProperties}>
                  <a href="#/home" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">🏠</div>Home
                  </a>
                  <a href="#features" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">✨</div>Features
                  </a>
                  <a href="#models" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">📦</div>Models
                  </a>
                  <a href="#architecture" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">🏗️</div>Architecture
                  </a>
                  <a href="#benchmarks" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">📊</div>Benchmarks
                  </a>
                  <a href="#/flowchart" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">📋</div>Flowchart
                  </a>
                  <a href="#/treequest" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">🌳</div>TreeQuest
                  </a>
                  <a href="#roadmap" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">🗺️</div>Roadmap
                  </a>
                  <a href="#enterprise" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5 animate-slide-up hover-lift">
                    <div className="h-4 w-4 text-cyan-300">🏢</div>Enterprise
                  </a>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
};

export default Header;