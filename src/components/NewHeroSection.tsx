'use client';

import React from 'react';

const NewHeroSection: React.FC = () => {
  return (
    <section id="hero" className="pt-16 sm:pt-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24 stagger animate-slide-up" style={{ '--a-delay': '0.1s' } as React.CSSProperties}>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div 
            className="animate-slide-up" 
            style={{ '--a-delay': '0.06s' } as React.CSSProperties}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/60 ring-1 ring-white/10 px-3 py-1 text-xs text-slate-300 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Open-source • Developer-first
            </div>
            <h1 className="mt-6 font-mono tracking-tight text-4xl sm:text-5xl lg:text-6xl text-white">
              Command smarter. Ship faster.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300">
              MONK CLI is an AI-powered command line for building, analyzing, and deploying software. Modular agents, persistent memory, and hybrid interfaces across CLI, VSCode, and APIs.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a 
                href="https://github.com/" 
                target="_blank" 
                rel="noopener" 
                className="inline-flex items-center justify-center gap-2 rounded-md bg-cyan-500 text-slate-950 px-5 py-3 text-sm font-medium hover:bg-cyan-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 transition-colors hover:-translate-y-0.5 will-change-transform"
              >
                <div className="h-4 w-4">💻</div>
                Try MONK CLI
              </a>
              <a 
                href="#/docs" 
                className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm text-slate-200 ring-1 ring-white/10 hover:bg-slate-800 hover:ring-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 transition hover:-translate-y-0.5 will-change-transform glass glass-hover backdrop-blur-md ring-1 ring-white/10"
              >
                <div className="h-4 w-4">📖</div>
                Read the Docs
              </a>
            </div>

            {/* Memory Visualization */}
            <div 
              className="mt-10 rounded-lg bg-slate-900/50 ring-1 ring-white/10 p-5 animate-fade-in glass glass-hover backdrop-blur-md ring-1 ring-white/10" 
              style={{ '--a-delay': '0.18s' } as React.CSSProperties}
            >
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <div className="h-4 w-4">🧠</div>
                Persistent Memory Health
              </div>
              <div 
                className="mt-4 space-y-3 stagger" 
                style={{ '--a-delay': '0.22s' } as React.CSSProperties}
              >
                <div className="animate-slide-up">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Episodic</span><span>72%</span>
                  </div>
                  <div className="h-2 rounded bg-slate-800 overflow-hidden glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-full w-[72%] bg-gradient-to-r from-cyan-400 to-blue-500 animate-pulse"></div>
                  </div>
                </div>
                <div className="animate-slide-up">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Semantic</span><span>89%</span>
                  </div>
                  <div className="h-2 rounded bg-slate-800 overflow-hidden glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-full w-[89%] bg-gradient-to-r from-emerald-400 to-teal-500 animate-pulse"></div>
                  </div>
                </div>
                <div className="animate-slide-up">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Procedural</span><span>64%</span>
                  </div>
                  <div className="h-2 rounded bg-slate-800 overflow-hidden glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-full w-[64%] bg-gradient-to-r from-fuchsia-400 to-pink-500 animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Terminal Demo Preview */}
          <div 
            id="demo" 
            className="lg:order-last animate-blur-in" 
            style={{ '--a-delay': '0.12s' } as React.CSSProperties}
          >
            <div className="rounded-xl bg-slate-900/70 ring-1 ring-white/10 overflow-hidden hover:ring-cyan-400/30 transition will-change-transform hover:-translate-y-0.5 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-white/10 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400"></span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                </div>
                <div className="text-xs text-slate-400 font-mono">monk@workspace • zsh</div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="space-y-2 font-mono text-sm leading-relaxed">
                  <div className="text-slate-400">$ /help</div>
                  <pre className="text-slate-200 whitespace-pre-wrap break-words">{`Available commands:
  /analyze       → static + runtime project insights
  /test          → generate + run tests w/ coverage
  /integrate     → connect services, DBs, queues
  /deploy        → zero-downtime rollout orchestrations`}</pre>

                  <div className="text-slate-400 mt-4">$ /analyze --repo . --focus perf</div>
                  <pre className="text-emerald-300 whitespace-pre-wrap break-words">{`✓ Found 12 hotspots • 3 critical paths
→ Suggestion: memoize parseGraph(); switch to streaming JSON parser
→ Memory-guided fix: reuse analyzer cache (semantic + procedural)`}</pre>

                  <div className="text-slate-400 mt-4">$ </div>
                  <div className="flex items-center gap-2 text-cyan-300">
                    <span className="opacity-70">Hint</span>
                    <span className="text-slate-400">•</span>
                    <span>Try <span className="text-cyan-400">/deploy --strategy canary</span></span>
                    <span className="h-3 w-1.5 bg-cyan-400/80 animate-pulse"></span>
                  </div>
                </div>

                {/* Inline badges */}
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-300 ring-1 ring-white/10 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-3.5 w-3.5">🔧</div>
                    modular agents
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-300 ring-1 ring-white/10 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-3.5 w-3.5">💾</div>
                    persistent memory
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2 py-1 text-[11px] text-slate-300 ring-1 ring-white/10 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
                    <div className="h-3.5 w-3.5">🔀</div>
                    hybrid interfaces
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Bottom Kicker */}
        <div 
          className="mt-14 grid sm:grid-cols-3 gap-4 stagger" 
          style={{ '--a-delay': '0.24s' } as React.CSSProperties}
        >
          <div className="rounded-lg bg-slate-900/50 ring-1 ring-white/10 p-4 animate-slide-up hover:ring-cyan-400/30 transition hover:-translate-y-0.5 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
            <div className="text-xs text-slate-400">Avg. task completion</div>
            <div className="mt-1 text-xl tracking-tight font-mono text-emerald-300">1.8x faster</div>
          </div>
          <div className="rounded-lg bg-slate-900/50 ring-1 ring-white/10 p-4 animate-slide-up hover:ring-cyan-400/30 transition hover:-translate-y-0.5 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
            <div className="text-xs text-slate-400">Integration coverage</div>
            <div className="mt-1 text-xl tracking-tight font-mono text-cyan-300">150+ adapters</div>
          </div>
          <div className="rounded-lg bg-slate-900/50 ring-1 ring-white/10 p-4 animate-slide-up hover:ring-cyan-400/30 transition hover:-translate-y-0.5 glass glass-hover backdrop-blur-md ring-1 ring-white/10">
            <div className="text-xs text-slate-400">Enterprise ready</div>
            <div className="mt-1 text-xl tracking-tight font-mono text-indigo-300">RBAC • SOC2 • GDPR</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewHeroSection;