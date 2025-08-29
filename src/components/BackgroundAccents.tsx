'use client';

/**
 * Background Accents Component
 * Animated gradient orbs for visual enhancement
 * Replicated from original MONK CLI design
 */

export function BackgroundAccents() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      {/* Top Right Cyan Accent */}
      <div className="absolute -top-24 right-0 h-64 w-64 rounded-full blur-3xl opacity-20 bg-cyan-500/40 animate-pulse-glow gpu-accelerated will-change-transform performance-optimized contain-paint" />
      
      {/* Left Center Fuchsia Accent */}
      <div className="absolute top-1/3 -left-20 h-72 w-72 rounded-full blur-3xl opacity-20 bg-fuchsia-500/30 animate-pulse-glow gpu-accelerated will-change-transform animation-delay-300 performance-optimized contain-paint" />
      
      {/* Bottom Center Indigo Accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-56 w-[36rem] rounded-full blur-3xl opacity-10 bg-indigo-500/40 animate-pulse-glow gpu-accelerated will-change-transform animation-delay-700 performance-optimized contain-paint" />
      
      {/* Additional floating accent for depth */}
      <div className="absolute top-1/4 right-1/3 h-32 w-32 rounded-full blur-2xl opacity-10 bg-emerald-400/30 animate-float animation-delay-1000 performance-optimized contain-paint gpu-accelerated" />
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)
          `,
          backgroundSize: '20px 20px'
        }}
      />
    </div>
  );
}