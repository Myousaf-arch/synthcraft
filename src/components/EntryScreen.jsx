'use client';

import { ArrowUpRight, Sparkles } from 'lucide-react';
import CrystalizedBall from '@/components/CrystalizedBall';

export default function EntryScreen({ onLaunch }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#050507] text-white select-none">
      {/* Lightweight Interactive Crystalized Ball */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[82vw] h-[82vw] max-w-[540px] max-h-[540px]">
          <CrystalizedBall
            preset="eclipse"
            color="#ffffff"
            size={0.82}
            crackle={0.55}
            fill={0.5}
            interactive
            hoverStrength={0.65}
            strands={3}
            flares={0.4}
            glow={0.75}
            sparks={0.25}
            particleCount={3500}
            motion="orbit"
            particleShape="round"
            depth={0.55}
            sway={0.4}
            twinkle={0.4}
            haze={0.5}
            dustSpeed={0.7}
            speed={0.85}
            intro
            paused={false}
          />
        </div>
      </div>

      {/* Subtle Readability Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,7,0.25)_0%,rgba(5,5,7,0.86)_82%)] pointer-events-none" />

      {/* Entry Navbar */}
      <header className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.png"
              alt="SynthCraft Logo"
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <span className="font-display text-base sm:text-xl font-bold tracking-[0.18em] text-white">
              SYNTH<span className="text-zinc-400">CRAFT</span>
            </span>
          </div>

          <button
            type="button"
            onClick={onLaunch}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white bg-white/[0.08] hover:bg-white/[0.16] border border-white/20 backdrop-blur-md transition-all cursor-pointer"
          >
            <span>Launch SynthCraft</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Center Entry Content */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-12 text-center pointer-events-none">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.07] border border-white/15 text-zinc-200 text-xs font-medium mb-6 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-zinc-200" />
            <span>Autonomous AI &amp; Next-Gen Software</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]">
            Welcome to SynthCraft.
          </h1>

          <p className="mt-4 sm:mt-5 text-zinc-300 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
            Production-grade AI agents, multi-agent systems, and high-speed full-stack software.
          </p>

          <div className="mt-8 pointer-events-auto">
            <button
              type="button"
              onClick={onLaunch}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black text-sm sm:text-base font-semibold shadow-[0_0_35px_rgba(255,255,255,0.28)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Launch SynthCraft</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </main>

      {/* Subtle Bottom Line */}
      <footer className="relative z-10 pb-6 text-center text-xs text-zinc-400 tracking-wide pointer-events-none">
        SYNTHCRAFT · INTELLIGENCE ENGINEERED
      </footer>
    </div>
  );
}