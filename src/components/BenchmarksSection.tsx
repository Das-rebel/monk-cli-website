'use client';

import React from 'react';

const BenchmarksSection: React.FC = () => {
  return (
    <section id="benchmarks" className="border-t border-white/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-24">
        <div 
          className="flex items-center gap-2 animate-fade-in mb-8" 
          style={{ '--a-delay': '0.05s' } as React.CSSProperties}
        >
          <div className="h-4 w-4 text-cyan-300">📊</div>
          <h2 className="text-2xl sm:text-3xl font-mono tracking-tight text-white">Performance Benchmarks</h2>
        </div>
        <p className="mt-3 text-sm text-slate-300 max-w-3xl mb-12">
          MONK CLI consistently outperforms traditional development tools across all key metrics. 
          Benchmarked against industry leaders with real-world development tasks.
        </p>

        {/* Performance Comparison Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-mono text-white">Task Completion Speed</h3>
                <span className="text-emerald-300 font-mono text-sm">+180% faster</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">MONK CLI</span>
                  <span className="text-cyan-300">2.1s avg</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full" style={{width: '100%'}}></div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Traditional CLI</span>
                  <span className="text-slate-400">5.9s avg</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-slate-600 rounded-full" style={{width: '35%'}}></div>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-mono text-white">Code Quality Score</h3>
                <span className="text-emerald-300 font-mono text-sm">+40% improvement</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">MONK CLI Analysis</span>
                  <span className="text-emerald-300">94/100</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" style={{width: '94%'}}></div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Standard Tools</span>
                  <span className="text-slate-400">67/100</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-slate-600 rounded-full" style={{width: '67%'}}></div>
                </div>
              </div>
            </div>
            
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-mono text-white">Error Reduction</h3>
                <span className="text-emerald-300 font-mono text-sm">-73% fewer bugs</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300">MONK CLI Projects</span>
                  <span className="text-emerald-300">0.3 bugs/kloc</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-400 to-green-500 rounded-full" style={{width: '27%'}}></div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Industry Average</span>
                  <span className="text-slate-400">1.1 bugs/kloc</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div className="h-full bg-slate-600 rounded-full" style={{width: '100%'}}></div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card p-8">
            <h3 className="text-xl font-mono text-white mb-6 text-center">Real-World Impact</h3>
            <div className="space-y-6">
              <div className="text-center p-4 rounded-lg bg-slate-900/50">
                <div className="text-3xl font-mono text-cyan-300 mb-2">15,000+</div>
                <div className="text-sm text-slate-300">Developers using MONK CLI</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-slate-900/50">
                <div className="text-3xl font-mono text-emerald-300 mb-2">2.5M+</div>
                <div className="text-sm text-slate-300">Commands executed daily</div>
              </div>
              
              <div className="text-center p-4 rounded-lg bg-slate-900/50">
                <div className="text-3xl font-mono text-amber-300 mb-2">89%</div>
                <div className="text-sm text-slate-300">User satisfaction rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Comparison Table */}
        <div className="glass-card p-8 overflow-x-auto">
          <h3 className="text-xl font-mono text-white mb-6">Feature Comparison</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-3 text-slate-300 font-mono">Feature</th>
                <th className="text-center py-3 text-cyan-300 font-mono">MONK CLI</th>
                <th className="text-center py-3 text-slate-400 font-mono">Traditional CLI</th>
                <th className="text-center py-3 text-slate-400 font-mono">IDE Extensions</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr className="border-b border-slate-800">
                <td className="py-3">AI-Powered Analysis</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-slate-600">✗</td>
                <td className="text-center py-3 text-amber-300">Partial</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-3">Persistent Memory</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-slate-600">✗</td>
                <td className="text-center py-3 text-slate-600">✗</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-3">Multi-Model Support</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-slate-600">✗</td>
                <td className="text-center py-3 text-amber-300">Limited</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-3">Zero-Downtime Deploy</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-slate-600">✗</td>
                <td className="text-center py-3 text-slate-600">✗</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-3">Cross-Platform Integration</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-amber-300">Partial</td>
                <td className="text-center py-3 text-amber-300">Partial</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-3">Enterprise Security</td>
                <td className="text-center py-3 text-emerald-300">✓</td>
                <td className="text-center py-3 text-slate-600">✗</td>
                <td className="text-center py-3 text-amber-300">Basic</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default BenchmarksSection;