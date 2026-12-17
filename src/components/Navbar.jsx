'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [pathname, setPathname] = useState('/');

  useEffect(() => {
    setPathname(window.location.pathname || '/');
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#07070a]/85 backdrop-blur-xl">
      <div className="w-full px-3 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Left Corner: Larger Original Logo + Brand Name */}
        <Link
          href="/"
          onClick={() => setPathname('/')}
          className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0"
        >
          <img
            src="/logo.png"
            alt="SynthCraft Logo"
            className="h-11 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-display text-lg sm:text-2xl font-bold tracking-[0.18em] text-white">
            SYNTH<span className="text-zinc-400">CRAFT</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {LINKS.map((link) => {
            const isHome = link.href === '/';
            const active = isHome
              ? pathname === '/'
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setPathname(link.href)}
                className={`transition-colors ${
                  active ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Button */}
        <div className="flex items-center shrink-0">
          <Link
            href="/contact"
            onClick={() => setPathname('/contact')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-black bg-white hover:bg-zinc-200 shadow-[0_0_24px_rgba(255,255,255,0.2)] transition-all"
          >
            Start a Project
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </div>

      {/* Always-Visible Mobile Navigation Bar (No Hamburger Click Required) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden border-t border-white/[0.06] bg-[#09090e]/95 px-3 py-2 flex items-center justify-around gap-1"
      >
        {LINKS.map((link) => {
          const isHome = link.href === '/';
          const active = isHome
            ? pathname === '/'
            : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setPathname(link.href)}
              className={`flex-1 text-center py-1.5 px-2 rounded-lg text-xs font-medium transition-colors ${
                active
                  ? 'bg-white/12 text-white font-semibold border border-white/15'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}