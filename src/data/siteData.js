export const SERVICES = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web Applications',
    tagline: 'End-to-end web products engineered for speed & scale.',
    desc: 'Custom SaaS platforms, admin dashboards, authentication flows, and high-throughput APIs built with modern React and Node/Python backends.',
    deliverables: [
      'Responsive Next.js / React Frontend',
      'REST / GraphQL API & Database Schema',
      'Role-Based Auth & Payment Webhooks',
      'Edge Cloud Deployment & CI/CD'
    ],
    stack: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS']
  },
  {
    id: 'ai',
    title: 'AI Agents & Workflow Automation',
    tagline: 'Practical AI systems grounded in your real business data.',
    desc: 'Custom LLM assistants, RAG knowledge bases, and automated operational pipelines that eliminate manual bottlenecks without hallucination.',
    deliverables: [
      'Custom RAG Document Search & Indexing',
      'Multi-Step AI Agent & Tool Calling',
      'API & CRM / Email Workflow Hooks',
      'Latency & Token Cost Optimization'
    ],
    stack: ['Python', 'FastAPI', 'LLM APIs', 'Vector DB', 'Cloudflare AI']
  },
  {
    id: 'mvp',
    title: 'Rapid MVP Sprints',
    tagline: 'Go from raw concept to live users in 2–4 weeks.',
    desc: 'Focused weekly engineering sprints for founders who need a clean, testable product in market fast—without technical debt.',
    deliverables: [
      'Technical Architecture & Scope Blueprint',
      'Core Feature Build & UI System',
      'Live Staging Previews Every Few Days',
      'Full Git Repository & Code Ownership'
    ],
    stack: ['Next.js', 'Supabase / D1', 'Stripe', 'Cloudflare Pages']
  }
];

export const PROJECTS = [
  {
    title: 'AI Knowledge & Ops Copilot',
    category: 'AI Systems',
    metric: '70% faster ticket triage',
    problem: 'Support teams wasted hours searching scattered PDFs and internal docs for technical answers.',
    solution: 'Built a semantic vector-search RAG copilot with source citations and automated ticket routing.',
    stack: ['Python', 'FastAPI', 'Vector Search', 'React']
  },
  {
    title: 'Multi-Tenant SaaS Control Plane',
    category: 'Full-Stack',
    metric: 'Sub-100ms API latency',
    problem: 'Growing B2B platform needed isolated workspaces, role permissions, and live usage billing.',
    solution: 'Engineered a multi-tenant Next.js & PostgreSQL architecture with automated webhook metering.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind']
  },
  {
    title: 'IoT & Live Sensor Telemetry Hub',
    category: 'IoT & Data',
    metric: 'Real-time stream sync',
    problem: 'Hardware sensors needed continuous ingestion and instant anomaly alerts without dashboard lag.',
    solution: 'Created an edge-ingested WebSocket pipeline with live time-series charts and threshold alerts.',
    stack: ['Edge Workers', 'WebSockets', 'React', 'Time-Series DB']
  },
  {
    title: 'Automated Lead & Proposal Engine',
    category: 'AI Systems',
    metric: '3x outbound throughput',
    problem: 'Manual client research and proposal drafting slowed down agency deal flow.',
    solution: 'Built an automated enrichment and structured brief generator integrated directly with email workflows.',
    stack: ['Next.js', 'LLM APIs', 'Resend', 'Node.js']
  }
];

export const ENGAGEMENT_MODELS = [
  {
    name: 'MVP / Fixed-Scope Sprint',
    badge: 'Founding Partner Slot Open',
    timeline: '2 – 4 Weeks',
    desc: 'Best when you have a clear product idea or specific AI feature and want a fixed deliverable on a tight schedule.',
    points: [
      'Locked scope & milestone roadmap',
      'Staging link updated every 3–4 days',
      'Production deployment included',
      '100% source code ownership'
    ]
  },
  {
    name: 'Dedicated Engineering Partner',
    badge: 'For Scaling Teams',
    timeline: 'Monthly Retainer',
    desc: 'Ongoing full-stack and AI engineering capacity to ship new features, optimize infrastructure, and iterate fast.',
    points: [
      'Direct async Slack / WhatsApp channel',
      'Continuous feature & AI pipeline builds',
      'Priority bug fixes & performance tuning',
      'Pause or scale anytime'
    ]
  }
];

export const PROCESS = [
  {
    step: '01',
    title: 'Scope & Architecture',
    detail: 'We align on goals, user flows, data/AI architecture, and a clear milestone plan.'
  },
  {
    step: '02',
    title: 'Sprint Build & Previews',
    detail: 'Rapid implementation with live staging links every few days so you can test early.'
  },
  {
    step: '03',
    title: 'Hardening & QA',
    detail: 'Edge cases, latency checks, auth/webhook flows, and responsive UI polish across devices.'
  },
  {
    step: '04',
    title: 'Launch & Handoff',
    detail: 'Production deployment, clean Git repository handoff, and clear documentation.'
  }
];