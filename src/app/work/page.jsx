'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/siteData';

const FILTERS = ['All', 'AI Systems', 'Full-Stack Web', 'MVP Engineering'];

export default function WorkPage() {
  const [active, setActive] = useState('All');

  const visible =
    active === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <div className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">
            Selected Work
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-5">
            Reference architectures &amp; shipped systems
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            A look at the web platforms, multi-agent pipelines, and rapid MVPs we design and deploy.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {FILTERS.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-white text-black font-semibold shadow-[0_0_20px_rgba(255,255,255,0.25)]'
                  : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-20">
          {visible.map((project) => (
            <article
              key={project.title}
              className="rounded-3xl bg-[#0e0e14]/90 border border-white/[0.08] hover:border-white/30 p-8 flex flex-col justify-between transition-all backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/[0.07] text-zinc-200 border border-white/15">
                    {project.category}
                  </span>
                  <span className="text-xs font-semibold text-white">
                    {project.metric}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-white mb-4">
                  {project.title}
                </h2>

                <div className="space-y-3 text-sm leading-relaxed mb-6">
                  <p className="text-zinc-400">
                    <strong className="text-zinc-200">Challenge:</strong> {project.problem}
                  </p>
                  <p className="text-zinc-400">
                    <strong className="text-zinc-200">Architecture:</strong> {project.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-5 border-t border-white/[0.08]">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-300 border border-white/[0.08]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-3xl bg-[#0e0e14]/95 border border-white/15 p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-2">
              Want something similar built for your team?
            </h3>
            <p className="text-zinc-400 text-sm">
              Tell us what you&apos;re building and we&apos;ll map out the architecture and timeline.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold shrink-0 transition-all"
          >
            Start a Conversation <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}