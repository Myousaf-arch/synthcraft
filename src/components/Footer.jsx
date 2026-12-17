import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060609]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <img src="/logo.png" alt="SynthCraft" className="h-10 w-auto object-contain" />
            <span className="font-display font-bold tracking-[0.16em] text-white">
              SYNTHCRAFT
            </span>
          </div>
          <p className="text-zinc-500 text-sm">
            Autonomous AI Systems &amp; Next-Gen Software Engineering.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-zinc-400">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/services" className="hover:text-white transition-colors">Services</Link>
          <Link href="/blog" className="hover:text-white transition-colors">Blogs</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-3 text-zinc-400">
          <a
            href="mailto:SynthCraft.dev@gmail.com"
            aria-label="Email SynthCraft"
            className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors"
          >
            <Mail className="w-5 h-5 text-white" />
            <span>SynthCraft.dev@gmail.com</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/[0.06] py-5 text-center text-xs text-zinc-600">
        © 2026 SynthCraft. All rights reserved.
      </div>
    </footer>
  );
}