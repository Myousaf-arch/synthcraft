import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ALL_SERVICES } from '@/data/services';

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

async function ServiceDetailContent({ params }) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8">
      <div className="mb-8">
        <Link
          href="/services"
          className="text-xs font-medium uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          Back to Services
        </Link>
      </div>

      {/* Obsidian Black Reflective Hero Header */}
      <header className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#18181f] via-[#0e0e13] to-[#060609] p-7 sm:p-10 mb-14 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 mb-3">
            {service.tagline}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.06] text-white mb-5">
            {service.title}
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            {service.summary}
          </p>
        </div>
      </header>

      {/* System Flow Diagram */}
      <section className="mb-16">
        <div className="mb-6">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2">
            Architecture Flow
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            How the system moves end-to-end
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.diagram.map((stage) => (
            <div
              key={stage.node}
              className="rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#14141a] to-[#09090d] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-medium text-zinc-400 mb-2.5">
                  {stage.step}
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {stage.node}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deliverables & Execution Phases */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
        <div className="rounded-2xl border border-white/[0.1] bg-[#0c0c11] p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 mb-2">
            Deliverables
          </p>
          <h2 className="font-display text-2xl font-bold text-white mb-5">
            What You Get
          </h2>
          <ul className="space-y-3 text-sm text-zinc-200 leading-relaxed">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="text-zinc-500">-</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-white/[0.1] bg-[#0c0c11] p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 mb-2">
            Process
          </p>
          <h2 className="font-display text-2xl font-bold text-white mb-5">
            How We Ship It
          </h2>
          <div className="space-y-4">
            {service.phases.map((phase, i) => (
              <div
                key={phase.title}
                className="pb-4 border-b border-white/[0.08] last:border-b-0 last:pb-0"
              >
                <div className="text-xs font-medium text-zinc-400 mb-1">
                  0{i + 1} · {phase.title}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border border-white/[0.12] bg-gradient-to-r from-[#14141a] to-[#0a0a0f] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
            Ready to scope {service.title}?
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base">
            Send over your current setup or goal and we&apos;ll outline the next
            steps.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-colors shrink-0"
        >
          Discuss This Service
        </Link>
      </section>
    </div>
  );
}

export default function ServiceDetailPage({ params }) {
  return (
    <main className="min-h-screen bg-[#07070a] text-white pt-24 pb-28">
      <Suspense
        fallback={
          <div className="max-w-6xl mx-auto px-5 sm:px-8 text-xs text-zinc-400">
            Loading architecture...
          </div>
        }
      >
        <ServiceDetailContent params={params} />
      </Suspense>
    </main>
  );
}