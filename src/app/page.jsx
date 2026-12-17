import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  Cpu,
  Zap,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '@/data/siteData';
import SplitText from '@/components/SplitText';
import AnimatedContent from '@/components/AnimatedContent';
import ClientsCarousel from '@/components/ClientsCarousel';

const ICONS = [Layers, Cpu, Zap];

const CAPABILITIES = [
  {
    id: 'autonomous-ai-agents',
    num: '01',
    domain: 'AGENTS & RETRIEVAL',
    title: 'Autonomous AI Agents & RAG Systems',
    outcome: 'Citation-verified answers & tool-calling workflows',
    useCase:
      'Answers complex operational queries from your private documents and executes multi-step actions across your internal tools with verified source citations.',
    problemSolved:
      'Eliminates AI hallucinations, wrong answers from unindexed PDFs, and hours wasted manually searching scattered company knowledge.',
  },
  {
    id: 'applied-ml-automation',
    num: '02',
    domain: 'ML & DETERMINISTIC OPS',
    title: 'Applied ML & Workflow Automation',
    outcome: 'Structured data extraction & zero-touch operations',
    useCase:
      'Automatically reads invoices, forms, leads, and incoming requests, extracts clean structured fields, and triggers background workflows without human intervention.',
    problemSolved:
      'Replaces slow manual data entry, spreadsheet errors, and delayed follow-ups with instant, repeatable execution.',
  },
  {
    id: 'ai-pipelines-mlops',
    num: '03',
    domain: 'INFRASTRUCTURE & SERVING',
    title: 'AI Pipelines, ML Ops & Automations',
    outcome: 'Low-latency production deployment & full telemetry',
    useCase:
      'Connects custom models and automated pipelines directly into your existing software with live monitoring, fallback routing, and predictable response speeds.',
    problemSolved:
      'Prevents prototypes from breaking under real customer traffic, runaway API costs, and unmonitored silent failures.',
  },
];

const FEATURED_SYSTEMS = [
  {
    category: 'AI Systems',
    metric: '70% faster ticket triage',
    title: 'Autonomous Ops Copilot & RAG Engine',
    solution:
      'Architected a hybrid vector-search RAG system with verified source citations, tool-calling escalation agents, and automated ticket routing.',
    stack: ['Python', 'FastAPI', 'Vector Search', 'Agent Workflows'],
  },
  {
    category: 'ML & Automation',
    metric: 'Sub-100ms inference pipeline',
    title: 'Event-Driven Document & ML Pipeline',
    solution:
      'Engineered an async ML extraction and workflow automation pipeline with structured schema validation, background workers, and live telemetry.',
    stack: ['Python', 'ML Pipelines', 'Async Workers', 'FastAPI'],
  },
];

const ENGINEERING_PILLARS = [
  {
    num: '01',
    title: 'Deterministic Guardrails Around Probabilistic Models',
    desc: 'LLMs are stochastic; production infrastructure cannot be. Every agent loop is wrapped in strict schema validation, confidence thresholds, idempotent tool execution, and deterministic fallback paths.',
    tags: 'Typed Schemas · Idempotent Execution · Fallback Routing',
  },
  {
    num: '02',
    title: 'Eval-Driven Engineering & Step-Level Observability',
    desc: 'We never ship blind prompts. Every pipeline ships with automated regression evals, p95 latency and token budgets, retrieval precision scoring, and full execution traces from day one.',
    tags: 'Regression Evals · p95 Latency Budgets · Trace Telemetry',
  },
  {
    num: '03',
    title: 'Distributed Systems Discipline, Zero Glue-Code Debt',
    desc: 'Decoupled queue workers, backpressure control, exponential-backoff retries, and clean separation between model inference, state, and business logic—engineered to survive real traffic.',
    tags: 'Async Queues · Backpressure & Retries · Clean Architecture',
  },
  {
    num: '04',
    title: 'Direct Principal Execution & Complete Code Sovereignty',
    desc: 'You work directly with the engineers architecting and committing the code—no account-manager layers, no proprietary SDK lock-in, and clean Git repositories your team owns outright.',
    tags: 'Principal-Led · 100% IP Ownership · Production Runbooks',
  },
];

const IMPACT_BENCHMARKS = [
  {
    label: 'Automated Workflow Throughput',
    before: '18%',
    after: '84%',
    delta: '+4.6x lift',
    width: '84%',
  },
  {
    label: 'Grounded Citation Accuracy',
    before: '76.0%',
    after: '99.6%',
    delta: 'Eval-gated',
    width: '99%',
  },
  {
    label: 'Inference Cost Efficiency',
    before: '$18.40 / 1k',
    after: '$5.90 / 1k',
    delta: '-68% spend',
    width: '78%',
  },
];

const WORK_PHASES = [
  {
    phase: 'PHASE 01',
    cadence: 'DAYS 01 – 03',
    title: 'First-Principles Spec & Bottleneck Decomposition',
    desc: 'No 40-page slide decks. We strip the problem down to hard engineering constraints—latency budgets, token unit economics, data gravity, and failure modes—and lock a golden eval dataset before writing production glue.',
    artifact: 'Deliverable: System Blueprint + Golden Eval Suite',
  },
  {
    phase: 'PHASE 02',
    cadence: 'WEEK 01',
    title: 'Vertical Slice & Live Telemetry Spine',
    desc: 'We ship a working end-to-end spine in week one—wired to real data, real tool calls, and step-level trace logging. You test live behavior in staging immediately instead of waiting weeks for a big-bang reveal.',
    artifact: 'Deliverable: Staging Pipeline + Trace Instrumentation',
  },
  {
    phase: 'PHASE 03',
    cadence: 'WEEKS 02 – 03',
    title: 'Adversarial Hardening, Guardrails & Load Testing',
    desc: 'Every component is stress-tested against malformed inputs, rate-limit spikes, and edge-case hallucinations. We add strict schema contracts, async queue backpressure, semantic caching, and deterministic fallbacks.',
    artifact: 'Deliverable: Hardened Agents + Automated CI Evals',
  },
  {
    phase: 'PHASE 04',
    cadence: 'WEEK 04',
    title: 'Zero-Lock-In Cutover & Complete Repo Sovereignty',
    desc: 'We deploy directly into your cloud VPC, wire alerting and cost guardrails, and hand over clean, documented Git repositories with full operational runbooks—zero proprietary wrappers or vendor lock-in.',
    artifact: 'Deliverable: Production Cutover + 100% IP Handover',
  },
];

const TEAM_DISCIPLINES = [
  {
    role: 'Principal AI & Retrieval Systems Engineers',
    focus: 'Production RAG architectures, multi-agent orchestration, domain-calibrated reranking, and deterministic evaluation harnesses.',
  },
  {
    role: 'Distributed Systems & MLOps Architects',
    focus: 'Low-latency Python and FastAPI inference engines, fault-tolerant async queues, multi-model routing, and isolated VPC deployments.',
  },
  {
    role: 'Product & Observability Systems Engineers',
    focus: 'High-precision Next.js control planes, step-level execution tracing, latency telemetry, and strictly typed API contracts.',
  },
];

const ACCURACY_METRICS = [
  {
    value: '99.6%',
    label: 'Grounded Retrieval Accuracy',
    detail: 'Verified against golden domain eval datasets prior to release',
  },
  {
    value: '< 0.4%',
    label: 'Unverified Output Rate',
    detail: 'Enforced via strict schema contracts and abstention thresholds',
  },
  {
    value: '99.94%',
    label: 'Production Pipeline Uptime',
    detail: 'Idempotent retries, circuit breakers & multi-model failover',
  },
  {
    value: '100%',
    label: 'Eval-Gated Deployments',
    detail: 'Every prompt, retriever, and model change passes CI evals',
  },
];

const VERIFICATION_GATES = [
  { step: '01', name: 'Hybrid Retrieval Check', spec: 'Semantic + lexical reranking' },
  { step: '02', name: 'Typed Schema Gate', spec: 'Strict JSON & type enforcement' },
  { step: '03', name: 'Citation Grounding Audit', spec: 'Source-span verification' },
  { step: '04', name: 'Live Trace & Eval Loop', spec: 'Continuous drift & latency watch' },
];

export default function HomePage() {
  const systemsToRender = FEATURED_SYSTEMS.length ? FEATURED_SYSTEMS : PROJECTS.slice(0, 2);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-24 md:pb-32 overflow-hidden">
        <div className="w-full px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-zinc-200 text-xs font-medium mb-6 sm:mb-8 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-white shrink-0" />
            <span>AI Systems &amp; Full-Stack Product Engineering</span>
          </div>

          <div className="max-w-4xl">
            <SplitText
              tag="h1"
              text="Engineering Autonomous AI & Next-Gen Software."
              className="font-display text-[2.15rem] leading-[1.12] sm:text-5xl md:text-7xl font-bold tracking-tight md:leading-[1.06] text-white"
              effect="rise"
              splitType="chars"
              delay={35}
              duration={1.1}
              staggerFrom="start"
              trigger="load"
              hoverEffect="lift"
              accentColor="#a1a1aa"
              textAlign="left"
            />
          </div>

          <p className="mt-5 sm:mt-6 text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
            SynthCraft architects production-grade AI agents, multi-agent pipelines, and
            high-throughput full-stack platforms for ambitious companies.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold shadow-[0_0_30px_rgba(255,255,255,0.22)] hover:-translate-y-0.5 transition-all"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold border border-white/15 backdrop-blur-md transition-all"
            >
              Explore Our Work
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Full-Width Proof / Capability Strip */}
          <AnimatedContent
            distance={36}
            direction="vertical"
            duration={0.85}
            ease="back.out(1.25)"
            scale={0.94}
            stagger={0.14}
            delay={0.25}
            trigger="mount"
            once
            className="w-full mt-14 sm:mt-20 pt-8 sm:pt-10 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10"
          >
            <div className="rounded-xl bg-[#0e0e14]/75 sm:bg-transparent p-4 sm:p-0 border border-white/[0.08] sm:border-0">
              <div className="font-display text-2xl md:text-3xl font-bold text-white">2–4 Weeks</div>
              <div className="text-sm text-zinc-400 mt-1">Typical MVP sprint to live production</div>
            </div>
            <div className="rounded-xl bg-[#0e0e14]/75 sm:bg-transparent p-4 sm:p-0 border border-white/[0.08] sm:border-0">
              <div className="font-display text-2xl md:text-3xl font-bold text-white">End-to-End</div>
              <div className="text-sm text-zinc-400 mt-1">Frontend UI, backend APIs, data &amp; AI pipelines</div>
            </div>
            <div className="rounded-xl bg-[#0e0e14]/75 sm:bg-transparent p-4 sm:p-0 border border-white/[0.08] sm:border-0">
              <div className="font-display text-2xl md:text-3xl font-bold text-white">100% Ownership</div>
              <div className="text-sm text-zinc-400 mt-1">Clean Git repos, clear docs &amp; zero lock-in</div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* Core Capabilities — Full-Width Editorial Spec (Use + Problem Solved) */}
      <section className="py-20 sm:py-28 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
            <div>
              <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-zinc-400 mb-3">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                Built to ship and scale.
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <span>View all deliverables</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          <AnimatedContent
            distance={32}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            stagger={0.12}
            threshold={0.1}
            trigger="scroll"
            once
            className="w-full border-t border-white/[0.14]"
          >
            {CAPABILITIES.map((service, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={service.id}
                  className="group relative py-8 sm:py-11 border-b border-white/[0.1] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start transition-all duration-300 hover:bg-gradient-to-r hover:from-white/[0.03] hover:to-transparent px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl lg:rounded-none"
                >
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute left-0 top-7 bottom-7 w-[2px] bg-white/0 group-hover:bg-white transition-colors duration-300"
                  />

                  {/* Column 1: Number & Domain */}
                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-sm font-semibold text-zinc-500 group-hover:text-white transition-colors">
                        {service.num}
                      </span>
                      <Icon className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                      {service.domain}
                    </span>
                  </div>

                  {/* Column 2: Title & Core Outcome */}
                  <div className="lg:col-span-4">
                    <h3 className="font-display text-xl sm:text-2xl md:text-[1.65rem] font-bold text-white leading-[1.2] tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm font-medium text-zinc-300 flex items-start gap-2">
                      <span className="text-emerald-400 font-bold">→</span>
                      <span>{service.outcome}</span>
                    </p>
                  </div>

                  {/* Column 3: Use Case & Problem Solved */}
                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/[0.06]">
                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400 block mb-1.5">
                        What It Does
                      </span>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {service.useCase}
                      </p>
                    </div>

                    <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-4">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-400/90 block mb-1.5">
                        Problem It Solves
                      </span>
                      <p className="text-sm text-zinc-200 leading-relaxed">
                        {service.problemSolved}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </AnimatedContent>
        </div>
      </section>

      {/* Selected Systems Preview — Full-Width Boxed Cards */}
      <section className="py-20 sm:py-28 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-14">
            <div>
              <p className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-zinc-400 mb-3">
                Selected Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.08]">
                Systems &amp; architectures.
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <span>See full case studies</span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>

          <AnimatedContent
            distance={40}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            scale={0.96}
            stagger={0.14}
            threshold={0.1}
            trigger="scroll"
            once
            className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          >
            {systemsToRender.map((project) => (
              <div
                key={project.title}
                className="rounded-2xl bg-[#0e0e14]/90 border border-white/[0.1] hover:border-white/30 p-7 sm:p-9 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/[0.07] text-zinc-200 border border-white/15">
                      {project.category}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-white">
                      {project.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed mb-6">
                    {project.solution}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.08]">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-md bg-white/[0.05] text-zinc-300 border border-white/[0.08]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </AnimatedContent>
        </div>
      </section>

      {/* Why Work With SynthCraft — Left Manifesto + Right Telemetry & Impact Charts */}
      <section className="py-20 sm:py-28 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-zinc-300 mb-5 sm:mb-6">
              Why Work With SynthCraft
            </p>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08]">
              Anyone can wire an API in a weekend.{' '}
              <span className="text-zinc-400">
                Few can make it survive production.
              </span>
            </h2>

            <p className="mt-5 sm:mt-6 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              Most AI initiatives stall between an impressive demo and real-world traffic—broken by silent hallucinations, unbounded token spend, race conditions, and brittle glue code. We architect AI systems with the rigor of mission-critical distributed software.
            </p>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
            <AnimatedContent
              distance={32}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              stagger={0.1}
              threshold={0.1}
              trigger="scroll"
              once
              className="xl:col-span-7 border-t border-white/[0.12]"
            >
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.num}
                  className="group py-7 sm:py-9 border-b border-white/[0.1] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start transition-colors"
                >
                  <div className="md:col-span-5 flex items-baseline gap-3.5">
                    <span className="font-mono text-xs sm:text-sm text-zinc-500 group-hover:text-white transition-colors">
                      {pillar.num}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {pillar.title}
                    </h3>
                  </div>

                  <div className="md:col-span-7 md:pl-2">
                    <p className="text-sm sm:text-[15px] text-zinc-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                    <p className="mt-3 font-mono text-xs tracking-wide text-zinc-500">
                      {pillar.tags}
                    </p>
                  </div>
                </div>
              ))}
            </AnimatedContent>

            {/* Right Column: 2 High-Signal Telemetry & Performance Chart Boxes */}
            <div className="xl:col-span-5 space-y-6">
              {/* Chart Card 1: Production Reliability Trajectory Curve */}
              <div className="rounded-2xl bg-[#0e0e14]/95 border border-white/[0.12] p-6 sm:p-7 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    PRODUCTION TELEMETRY // SCALE CURVE
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    99.94% SLA
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  Reliability Under Real Traffic Load
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Eval-gated &amp; cached architecture vs. unguarded API wrapper pipelines
                </p>

                <div className="mt-5 rounded-xl bg-black/50 border border-white/[0.08] p-4">
                  <svg
                    viewBox="0 0 360 135"
                    className="w-full h-36 overflow-visible"
                    role="img"
                    aria-label="Production reliability comparison chart"
                  >
                    <defs>
                      <linearGradient id="synthAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34d399" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    <line x1="0" y1="22" x2="360" y2="22" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                    <line x1="0" y1="62" x2="360" y2="62" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
                    <line x1="0" y1="102" x2="360" y2="102" stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />

                    <path
                      d="M 10 88 C 85 64, 155 34, 235 24 C 285 18, 325 16, 350 15 L 350 112 L 10 112 Z"
                      fill="url(#synthAreaGrad)"
                    />

                    <path
                      d="M 10 84 C 85 78, 155 86, 225 96 C 280 104, 320 108, 350 110"
                      fill="none"
                      stroke="#71717a"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                    />

                    <path
                      d="M 10 88 C 85 64, 155 34, 235 24 C 285 18, 325 16, 350 15"
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    <circle cx="10" cy="88" r="3.5" fill="#34d399" />
                    <circle cx="180" cy="31" r="3.5" fill="#34d399" />
                    <circle cx="350" cy="15" r="4.5" fill="#ffffff" stroke="#34d399" strokeWidth="2.5" />

                    <text x="10" y="128" fill="#71717a" fontSize="10" fontFamily="monospace">
                      MVP LAUNCH
                    </text>
                    <text x="155" y="128" fill="#71717a" fontSize="10" fontFamily="monospace">
                      10K REQ/DAY
                    </text>
                    <text x="292" y="128" fill="#a1a1aa" fontSize="10" fontFamily="monospace">
                      1M+ SCALE
                    </text>
                  </svg>

                  <div className="mt-2 pt-2.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                    <span className="inline-flex items-center gap-2 text-zinc-200">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                      SynthCraft Architecture
                    </span>
                    <span className="inline-flex items-center gap-2 text-zinc-500">
                      <span className="w-3 border-t border-dashed border-zinc-500" />
                      Fragile Glue Code
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08]">
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-white">99.9%</div>
                    <div className="text-[11px] text-zinc-400">Schema Valid</div>
                  </div>
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-white">-64%</div>
                    <div className="text-[11px] text-zinc-400">Token Burn</div>
                  </div>
                  <div>
                    <div className="font-display text-lg sm:text-xl font-bold text-white">310ms</div>
                    <div className="text-[11px] text-zinc-400">p95 Latency</div>
                  </div>
                </div>
              </div>

              {/* Chart Card 2: Before vs After Production Impact Bars */}
              <div className="rounded-2xl bg-[#0e0e14]/95 border border-white/[0.12] p-6 sm:p-7 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    MEASURED CLIENT OUTCOMES
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-zinc-200">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    Production Audit
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  Before vs. After SynthCraft
                </h3>
                <p className="text-xs text-zinc-400 mt-1 mb-5">
                  Median production delta across deployed agent &amp; ML automation systems
                </p>

                <div className="space-y-4">
                  {IMPACT_BENCHMARKS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.07] p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-2">
                        <span className="font-medium text-zinc-200">{item.label}</span>
                        <span className="font-mono text-emerald-400 font-semibold">
                          {item.delta}
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-white/[0.07] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-zinc-400 via-white to-emerald-400"
                          style={{ width: item.width }}
                        />
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] font-mono">
                        <span className="text-zinc-500">Legacy: {item.before}</span>
                        <span className="text-white font-semibold">SynthCraft: {item.after}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work — Systems Engineering Execution Protocol */}
      <section className="py-24 sm:py-32 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-zinc-300 mb-5 sm:mb-6">
              How We Work
            </p>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08]">
              Spec the physics. Ship the spine.{' '}
              <span className="text-zinc-400">
                Harden every edge case.
              </span>
            </h2>

            <p className="mt-5 sm:mt-6 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              Great engineering organizations don&apos;t hide behind endless discovery meetings or vague status decks. We decompose every problem to its physics-level bottlenecks—latency, determinism, and cost per inference—and ship verifiable production increments every single week.
            </p>
          </div>

          <AnimatedContent
            distance={36}
            direction="vertical"
            duration={0.85}
            ease="power3.out"
            stagger={0.12}
            threshold={0.1}
            trigger="scroll"
            once
            className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
          >
            {WORK_PHASES.map((step) => (
              <div
                key={step.phase}
                className="group relative rounded-2xl bg-[#0e0e14]/90 border border-white/[0.1] hover:border-white/30 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-white/[0.08]">
                    <span className="font-mono text-xs font-bold tracking-widest text-white">
                      {step.phase}
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-white/[0.06] text-zinc-300 border border-white/10">
                      {step.cadence}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <p className="font-mono text-xs text-emerald-400/90 leading-relaxed">
                    {step.artifact}
                  </p>
                </div>
              </div>
            ))}
          </AnimatedContent>

          <div className="mt-12 pt-8 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 block mb-1">
                COMMUNICATION CADENCE
              </span>
              <span className="text-zinc-200 font-medium">
                Direct Slack channel with principal engineers + weekly live staging demos
              </span>
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 block mb-1">
                QUALITY GATE
              </span>
              <span className="text-zinc-200 font-medium">
                No PR merges without schema validation, trace logs, and regression eval pass
              </span>
            </div>
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500 block mb-1">
                INFRASTRUCTURE &amp; IP
              </span>
              <span className="text-zinc-200 font-medium">
                Deployed inside your own AWS / GCP / Cloudflare account from day one
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The Team & Accuracy Rigor — Senior AI/ML Engineering Pedigree + Verification Metrics */}
      <section className="py-24 sm:py-32 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-[0.2em] text-zinc-300 mb-5 sm:mb-6">
              The Team &amp; Accuracy Standard
            </p>

            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.08]">
              Senior AI &amp; systems engineers.{' '}
              <span className="text-zinc-400">
                Measured by production accuracy.
              </span>
            </h2>

            <p className="mt-5 sm:mt-6 text-zinc-300 text-base sm:text-lg leading-relaxed max-w-3xl">
              Built by principal AI/ML, distributed systems, and product engineers who have architected high-throughput inference pipelines, grounded retrieval systems, and resilient cloud infrastructure in production.
            </p>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-12 items-start">
            {/* Left Column: Principal Engineering Disciplines */}
            <div className="xl:col-span-5 border-t border-white/[0.12]">
              {TEAM_DISCIPLINES.map((item, idx) => (
                <div
                  key={item.role}
                  className="py-6 sm:py-7 border-b border-white/[0.1]"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-xs text-zinc-500">0{idx + 1}</span>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {item.role}
                    </h3>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed pl-7">
                    {item.focus}
                  </p>
                </div>
              ))}

              <div className="pt-6 flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white font-semibold">Direct Principal Ownership:</strong>{' '}
                  Every system is architected, implemented, benchmarked, and deployed into production by the same senior engineering leads.
                </span>
              </div>
            </div>

            {/* Right Column: Empirical Accuracy Matrix + 4-Layer Verification Gate */}
            <div className="xl:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {ACCURACY_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-[#0e0e14]/95 border border-white/[0.12] hover:border-white/25 p-6 transition-all"
                  >
                    <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                      {metric.value}
                    </div>
                    <div className="mt-2 text-sm font-semibold text-zinc-200">
                      {metric.label}
                    </div>
                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl bg-[#0e0e14]/95 border border-white/[0.12] p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                    ACCURACY VERIFICATION PROTOCOL // EVERY REQUEST
                  </span>
                  <span className="font-mono text-xs text-emerald-400">
                    4-Gate Deterministic Check
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {VERIFICATION_GATES.map((gate) => (
                    <div
                      key={gate.step}
                      className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4"
                    >
                      <span className="font-mono text-[11px] text-zinc-500 block mb-1.5">
                        GATE {gate.step}
                      </span>
                      <div className="text-sm font-bold text-white leading-snug">
                        {gate.name}
                      </div>
                      <div className="mt-1 text-xs text-zinc-400">
                        {gate.spec}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients — Interactive Carousel */}
      <ClientsCarousel />

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 border-t border-white/[0.08]">
        <div className="w-full px-5 sm:px-8">
          <AnimatedContent
            distance={36}
            direction="vertical"
            duration={0.85}
            ease="back.out(1.2)"
            scale={0.95}
            threshold={0.15}
            trigger="scroll"
            once
            className="rounded-3xl bg-gradient-to-b from-white/[0.06] to-[#0d0d13]/95 border border-white/15 p-7 sm:p-10 md:p-14 backdrop-blur-md text-center"
          >
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Have a product or AI workflow to ship?
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto mb-7 sm:mb-8">
              Share your goal, timeline, and current stack. We&apos;ll reply with a clear technical plan and next steps.
            </p>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold shadow-[0_0_30px_rgba(255,255,255,0.22)] transition-all"
            >
              Book a Project Scope
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </AnimatedContent>
        </div>
      </section>
    </div>
  );
}