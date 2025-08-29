'use client';

import React from 'react';

const ModelsSection: React.FC = () => {
  return (
    <section id="models" className="border-t border-white/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24">
        <div 
          className="flex items-center gap-2 animate-fade-in" 
          style={{ '--a-delay': '0.05s' } as React.CSSProperties}
        >
          <div className="h-4 w-4 text-cyan-300">📦</div>
          <h2 className="text-2xl sm:text-3xl font-mono tracking-tight text-white">Supported models & providers</h2>
        </div>
        <p className="mt-3 text-sm text-slate-300 max-w-3xl">
          Route automatically based on quality, latency, and cost—or pin a specific foundation model. Works with hosted APIs and local runtimes.
        </p>

        {/* KPI mini cards (glass-inspired) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white/5 backdrop-blur ring-1 ring-white/10 p-5 hover:bg-white/7.5 transition hover:-translate-y-0.5 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Routing success</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <div className="mt-2 text-2xl font-mono tracking-tight text-emerald-300">98.2%</div>
            <div className="mt-1 text-[11px] text-slate-400">evaluated on 5k tasks</div>
          </div>
          <div className="rounded-2xl bg-white/5 backdrop-blur ring-1 ring-white/10 p-5 hover:bg-white/7.5 transition hover:-translate-y-0.5 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Median latency (TTFT)</span>
              <div className="h-4 w-4 text-cyan-300">📈</div>
            </div>
            <div className="mt-2 text-2xl font-mono tracking-tight text-cyan-300">220ms</div>
            <div className="mt-1 text-[11px] text-slate-400">with streaming</div>
          </div>
          <div className="rounded-2xl bg-white/5 backdrop-blur ring-1 ring-white/10 p-5 hover:bg-white/7.5 transition hover:-translate-y-0.5 glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Cost optimizer</span>
              <div className="h-4 w-4 text-amber-300">🐷</div>
            </div>
            <div className="mt-2 text-2xl font-mono tracking-tight text-amber-300">-34%</div>
            <div className="mt-1 text-[11px] text-slate-400">vs fixed provider</div>
          </div>
        </div>

        {/* Providers grid */}
        <div 
          className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 stagger" 
          style={{ '--a-delay': '0.1s' } as React.CSSProperties}
        >
          {/* OpenAI Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-cyan-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-cyan-300">🤖</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">OpenAI</div>
                  <div className="text-[10px] text-slate-400">API</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">global</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">GPT-4.1</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">GPT-4o</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">o3</span>
            </div>
          </div>

          {/* Anthropic Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-emerald-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-emerald-300">🧠</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Anthropic</div>
                  <div className="text-[10px] text-slate-400">API</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">US/EU</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Claude 3.5 Sonnet</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Claude 3.5 Haiku</span>
            </div>
          </div>

          {/* Google Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-indigo-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-indigo-300">🎯</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Google</div>
                  <div className="text-[10px] text-slate-400">API</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">global</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Gemini 1.5 Pro</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Gemini 1.5 Flash</span>
            </div>
          </div>

          {/* Meta Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-fuchsia-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-fuchsia-300">🦙</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Meta</div>
                  <div className="text-[10px] text-slate-400">open</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">self/hosted</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Llama 3.1 8B</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Llama 3.1 70B</span>
            </div>
          </div>

          {/* Mistral Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-teal-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-teal-300">🌊</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Mistral</div>
                  <div className="text-[10px] text-slate-400">API</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">EU</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Mistral Large</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Codestral</span>
            </div>
          </div>

          {/* Cohere Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-violet-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-violet-300">⚡</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Cohere</div>
                  <div className="text-[10px] text-slate-400">API</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">global</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Command-R+</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Embed</span>
            </div>
          </div>

          {/* Local/Ollama Provider Card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-amber-300 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-amber-300">🏠</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">Ollama</div>
                  <div className="text-[10px] text-slate-400">local</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">self-hosted</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Llama 3.1</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">CodeLlama</span>
            </div>
          </div>

          {/* Plus more card */}
          <div className="animate-slide-up rounded-xl bg-slate-900/50 ring-1 ring-white/10 p-5 hover:ring-cyan-400/30 hover:bg-slate-900/70 transition glass glass-hover animate-slide-up hover-lift transition-all duration-300 ease-out">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg bg-slate-900 text-slate-400 flex items-center justify-center ring-1 ring-white/10 overflow-hidden glass glass-hover animate-slide-up hover-lift">
                  <div className="h-5 w-5 text-slate-400">➕</div>
                </div>
                <div>
                  <div className="text-sm font-mono tracking-tight">+ 15 more</div>
                  <div className="text-[10px] text-slate-400">providers</div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400">expanding</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Azure OpenAI</span>
              <span className="px-2 py-1 text-[11px] rounded-md bg-white/5 ring-1 ring-white/10 text-slate-300 glass glass-hover animate-slide-up hover-lift">Vertex AI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelsSection;