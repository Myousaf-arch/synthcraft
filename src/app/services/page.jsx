import Link from 'next/link';
import { SERVICES, WEB_SERVICES, AUTOMATION_SERVICES } from '@/data/services';

function ZigZagRow({ service, index }) {
  const isEven = index % 2 === 0;

  const cardBlock = (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#18181f] via-[#0e0e13] to-[#060609] p-5 sm:p-8 lg:p-9 flex flex-col justify-between h-full shadow-[0_14px_36px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-white/[0.28] transition-colors duration-300">
      {/* Top White Glass Reflection Line */}
      <div className="pointer-events-none absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80" />

      <div className="relative z-10">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500 mb-2">
          0{index + 1}
        </span>

        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2.5 lg:mb-3.5 leading-snug">
          {service.title}
        </h2>

        <p className="text-[13px] sm:text-sm lg:text-[15px] text-zinc-400 leading-relaxed mb-5 lg:mb-8">
          {service.summary}
        </p>

        {/* Compact Mobile Details (Hidden on lg where side explanation shows) */}
        <div className="lg:hidden space-y-3 pt-4 mb-5 border-t border-white/[0.08] text-left">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400 block mb-0.5">
              Why It&apos;s Used
            </span>
            <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
              {service.whyUsed}
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400 block mb-0.5">
              How It Works
            </span>
            <p className="text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
              {service.whatItDoes}
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-400/90 block mb-0.5">
              Problem It Solves
            </span>
            <p className="text-xs sm:text-[13px] text-zinc-200 leading-relaxed">
              {service.problemSolved}
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10">
        <Link
          href={`/services/${service.slug}`}
          className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs font-semibold text-black bg-white hover:bg-zinc-200 transition-colors"
        >
          Inspect Architecture
        </Link>
      </div>
    </div>
  );

  const explanationBlock = (
    <div className="hidden lg:flex flex-col justify-center space-y-5 px-4">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
          Why It&apos;s Used
        </h3>
        <p className="text-[15px] text-zinc-300 leading-relaxed">
          {service.whyUsed}
        </p>
      </div>

      <div className="pt-4 border-t border-white/[0.08]">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400 mb-1.5">
          How It Works
        </h3>
        <p className="text-[15px] text-zinc-300 leading-relaxed">
          {service.whatItDoes}
        </p>
      </div>

      <div className="pt-4 border-t border-white/[0.08]">
        <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400/90 mb-1.5">
          Problem It Solves
        </h3>
        <p className="text-[15px] text-zinc-200 leading-relaxed">
          {service.problemSolved}
        </p>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
      {isEven ? (
        <>
          <div className="lg:col-span-6">{cardBlock}</div>
          <div className="hidden lg:flex lg:col-span-6 items-center">{explanationBlock}</div>
        </>
      ) : (
        <>
          <div className="hidden lg:flex lg:col-span-6 lg:order-1 items-center">
            {explanationBlock}
          </div>
          <div className="lg:col-span-6 lg:order-2">{cardBlock}</div>
        </>
      )}
    </div>
  );
}

function FeatureBanner({ src, alt, eyebrow, title }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 my-12 sm:my-20">
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-gradient-to-br from-[#18181f] via-[#0e0e13] to-[#060609] p-2 sm:p-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.18)]">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80" />
        <div className="relative overflow-hidden rounded-xl aspect-[16/9] sm:aspect-[21/9]">
          <img src={src} alt={alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/45 to-transparent" />
          <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-7 sm:left-7 sm:right-7">
            <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-300 mb-1">
              {eyebrow}
            </p>
            <h3 className="font-display text-lg sm:text-3xl font-bold text-white leading-snug">
              {title}
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
}

const CUSTOM_FLOW_NODES = [
  {
    step: '01',
    title: 'Share Your Idea',
    detail:
      'Tell us what you want to build or automate—even a rough concept or voice note is enough.',
  },
  {
    step: '02',
    title: 'System Blueprint',
    detail:
      'We map the architecture, user flow, and clear milestones around your exact requirements.',
  },
  {
    step: '03',
    title: 'Custom Build & Launch',
    detail:
      'We engineer, test, and ship a production-ready solution built specifically for you.',
  },
];

export default function ServicesPage() {
  const firstThreeWeb = WEB_SERVICES.slice(0, 3);
  const nextThreeWeb = WEB_SERVICES.slice(3, 6);

  const firstTwoAuto = AUTOMATION_SERVICES.slice(0, 2);
  const middleThreeAuto = AUTOMATION_SERVICES.slice(2, 5);
  const lastTwoAuto = AUTOMATION_SERVICES.slice(5, 7);

  return (
    <main className="min-h-screen bg-[#07070a] text-white pt-8 sm:pt-12 pb-20 sm:pb-28">
      {/* =========================================================
          PART 1: APPLIED AI & INTELLIGENT SYSTEMS
      ========================================================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-10 sm:mb-14">
        <div className="max-w-2xl text-left">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
            Capabilities
          </p>
          <h1 className="font-display text-2xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-3.5">
            Applied AI &amp; intelligent systems.
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Autonomous agents, custom language models, grounded knowledge
            systems, predictive intelligence, and visual AI built for real
            operations.
          </p>
        </div>
      </div>

      {/* Zig-Zag AI Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-8 mb-16 sm:mb-24">
        <div className="space-y-6 sm:space-y-12 lg:space-y-16">
          {SERVICES.map((service, index) => (
            <ZigZagRow key={service.slug} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* =========================================================
          PART 2: WEB DEVELOPMENT, 3D PLATFORMS & SEO
      ========================================================= */}
      <section className="pt-14 sm:pt-20 pb-16 sm:pb-24 border-t border-white/[0.1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-10 sm:mb-14">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
              Web &amp; Digital Engineering
            </p>
            <h2 className="font-display text-2xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-3.5">
              Custom websites, 3D experiences &amp; organic growth.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              High-converting websites, interactive 3D web platforms, full-stack
              applications, and technical SEO engineered for speed and search
              visibility.
            </p>
          </div>
        </div>

        {/* First 3 Web Zig-Zag Cards */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="space-y-6 sm:space-y-12 lg:space-y-16">
            {firstThreeWeb.map((service, index) => (
              <ZigZagRow key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>

        {/* Web Feature Banner */}
        <FeatureBanner
          src="/web development.jpg"
          alt="Web Development Architecture"
          eyebrow="End-to-End Web Systems"
          title="Built for speed, interactivity & search dominance."
        />

        {/* Next 3 Web & SEO Zig-Zag Cards */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="space-y-6 sm:space-y-12 lg:space-y-16">
            {nextThreeWeb.map((service, index) => (
              <ZigZagRow
                key={service.slug}
                service={service}
                index={index + 3}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PART 3: AI WORKFLOW & BUSINESS AUTOMATION
      ========================================================= */}
      <section className="pt-14 sm:pt-20 pb-16 sm:pb-24 border-t border-white/[0.1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 mb-10 sm:mb-14">
          <div className="max-w-2xl text-left">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
              Workflow &amp; Operations Automation
            </p>
            <h2 className="font-display text-2xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-3.5">
              Automations.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              End-to-end operational automation that answers calls, books
              patients and guests, triages emails, qualifies leads, and syncs
              back-office workflows 24/7.
            </p>
          </div>
        </div>

        {/* Cards 1 & 2 */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="space-y-6 sm:space-y-12 lg:space-y-16">
            {firstTwoAuto.map((service, index) => (
              <ZigZagRow key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>

        {/* Automation Pic 1 */}
        <FeatureBanner
          src="/automation-1.jpg"
          alt="AI Automation Control Level"
          eyebrow="Always-On Operations"
          title="Zero missed calls, zero manual bottlenecks."
        />

        {/* Cards 3, 4 & 5 */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="space-y-6 sm:space-y-12 lg:space-y-16">
            {middleThreeAuto.map((service, index) => (
              <ZigZagRow
                key={service.slug}
                service={service}
                index={index + 2}
              />
            ))}
          </div>
        </div>

        {/* Automation Pic 2 */}
        <FeatureBanner
          src="/automation-2.jpg"
          alt="Connected AI Automation Architecture"
          eyebrow="Connected Workflows"
          title="Every channel, inbox, and schedule running in sync."
        />

        {/* Cards 6 & 7 */}
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="space-y-6 sm:space-y-12 lg:space-y-16">
            {lastTwoAuto.map((service, index) => (
              <ZigZagRow
                key={service.slug}
                service={service}
                index={index + 5}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          PART 4: CUSTOM BUILD & CREATIVE IDEA SECTION
      ========================================================= */}
      <section className="pt-14 sm:pt-20 border-t border-white/[0.1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#18181f] via-[#0d0d12] to-[#060609] p-6 sm:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18)]">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-80" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-4 sm:space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
                  Custom Engineering &amp; Ideas
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-[1.12] text-white">
                  Didn&apos;t find the exact service you need?
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  If you need a specific solution that isn&apos;t listed here,
                  let us know and we&apos;ll build it around your workflow. And
                  if you have a creative idea in your head—even half-formed—feel
                  free to talk with us.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-colors"
                  >
                    Tell Us What You Need
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-medium text-white border border-white/[0.16] bg-white/[0.04] hover:bg-white/[0.09] transition-colors"
                  >
                    Share a Creative Idea
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative space-y-3.5 sm:space-y-4">
                  <div className="pointer-events-none absolute left-7 top-8 bottom-8 w-[1px] bg-gradient-to-b from-white/30 via-white/15 to-transparent" />

                  {CUSTOM_FLOW_NODES.map((node) => (
                    <div
                      key={node.step}
                      className="relative flex items-start gap-3.5 sm:gap-4 rounded-2xl border border-white/[0.1] bg-[#0b0b10]/90 p-4 sm:p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    >
                      <div className="relative z-10 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.16] bg-[#16161d] text-xs font-semibold text-white">
                        {node.step}
                      </div>
                      <div>
                        <h3 className="font-display text-sm sm:text-base font-bold text-white mb-1">
                          {node.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          {node.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}