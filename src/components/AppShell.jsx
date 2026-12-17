'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FluxLines from '@/components/FluxLines';
import EntryScreen from '@/components/EntryScreen';

export default function AppShell({ children }) {
  const [launched, setLaunched] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="relative z-10 min-h-screen flex flex-col bg-[#07070a] text-[#f5f5f7]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      {!launched && (
        <div className="fixed inset-0 z-[100]">
          <EntryScreen onLaunch={() => setLaunched(true)} />
        </div>
      )}

      {/* Global Interactive WebGL Background (Smooth DPR Cap) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <FluxLines
          colors={['#ffffff', '#d4d4d8', '#71717a']}
          glow={1.8}
          rimWidth={0.2}
          lineWidth={1}
          flowDirection="down"
          mouseInteraction
          clickSwirl
          speed={0.5}
          scale={1.6}
          turbulence={1}
          fluidity={0.1}
          sharpness={2.1}
          shimmer={1.5}
          mouseStrength={1}
          mouseRadius={0.35}
          opacity={0.7}
          dpr={1.25}
          intro
          lightMode={false}
        />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}