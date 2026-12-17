export const SERVICES = [
  {
    slug: 'ai-agents-gpt-chatbots',
    code: '01',
    tagline: 'AUTONOMOUS MULTI-STEP AGENTS & CUSTOM GPT ASSISTANTS.',
    title: 'AI Agents & GPT Chatbots',
    summary:
      'Custom GPT assistants, conversational booking agents, and multi-step reasoning workflows engineered with strict validation and safe fallbacks.',
    whyUsed:
      'Used when businesses need an intelligent assistant that actually takes actions—booking appointments, querying records, and answering customers 24/7 instead of giving generic replies.',
    whatItDoes:
      'Connects GPT reasoning models with live business workflows and structured guardrails so every action is verified before execution.',
    problemSolved:
      'Eliminates missed leads, slow manual customer support, and repetitive booking bottlenecks without risking broken outputs.',
    stack: ['GPT', 'AI Agents', 'Reasoning', 'Guardrails'],
    deliverables: [
      'Custom GPT & conversational assistants with context memory',
      'Automated booking, qualification & customer support workflows',
      'Strict output validation, retry logic & safe human handoff',
      'Full conversation logging & reliability monitoring',
    ],
    diagram: [
      {
        step: '01',
        node: 'User Intent & Context',
        detail: 'Captures customer request, history, and session state',
      },
      {
        step: '02',
        node: 'Agent Orchestrator',
        detail: 'Plans multi-step actions and selects required operations',
      },
      {
        step: '03',
        node: 'Validation Gate',
        detail: 'Verifies structured outputs and blocks unsafe actions',
      },
      {
        step: '04',
        node: 'Verified Execution',
        detail: 'Completes booking or response with clean audit logs',
      },
    ],
    phases: [
      {
        title: 'Flow & Edge-Case Mapping',
        desc: 'Define exact user journeys, fallback rules, and escalation triggers.',
      },
      {
        title: 'Agent & Guardrail Engineering',
        desc: 'Build reasoning workflows, memory state, and validation checks.',
      },
      {
        title: 'Stress Testing & Launch',
        desc: 'Test adversarial scenarios, tune response speed, and deploy.',
      },
    ],
  },
  {
    slug: 'llm-fine-tuning-lora-qlora-dpo',
    code: '02',
    tagline: 'DOMAIN ADAPTATION & PREFERENCE ALIGNMENT FOR LANGUAGE MODELS.',
    title: 'LLM Fine-Tuning (LoRA, QLoRA & DPO)',
    summary:
      'Specialized language models adapted with LoRA, QLoRA, and DPO alignment for domain precision, consistent tone, and efficient inference.',
    whyUsed:
      'Used when off-the-shelf models fail on specialized terminology, strict output formatting, or privacy requirements—and renting massive APIs becomes too costly.',
    whatItDoes:
      'Adapts open-weight language models on your domain dataset using parameter-efficient adapters and preference alignment.',
    problemSolved:
      'Solves inconsistent model behavior, high recurring API bills, and weak domain accuracy by giving you a tailored model you control.',
    stack: ['LoRA', 'QLoRA', 'DPO', 'Alignment'],
    deliverables: [
      'Supervised fine-tuning with LoRA & QLoRA adapters',
      'Direct Preference Optimization (DPO) for alignment & quality',
      'Custom structured output formatting & evaluation benchmarks',
      'Quantized model weights optimized for fast, low-cost serving',
    ],
    diagram: [
      {
        step: '01',
        node: 'Domain & Preference Pairs',
        detail: 'Curates clean instruction examples and preference data',
      },
      {
        step: '02',
        node: 'Adapter Training',
        detail: 'Trains parameter-efficient low-rank weights on base models',
      },
      {
        step: '03',
        node: 'Alignment & Eval',
        detail: 'Aligns preferred responses and benchmarks accuracy',
      },
      {
        step: '04',
        node: 'Optimized Serving',
        detail: 'Exports compressed weights for fast production inference',
      },
    ],
    phases: [
      {
        title: 'Dataset Curation',
        desc: 'Structure domain examples and build high-signal training pairs.',
      },
      {
        title: 'Adapter & Preference Tuning',
        desc: 'Run reproducible training and preference alignment with eval tracking.',
      },
      {
        title: 'Benchmarking & Release',
        desc: 'Verify against held-out test sets and package for serving.',
      },
    ],
  },
  {
    slug: 'rag-knowledge-systems-langchain-bert',
    code: '03',
    tagline: 'GROUNDED RETRIEVAL & CITATION VERIFICATION OVER PRIVATE DATA.',
    title: 'RAG & Knowledge Systems',
    summary:
      'Enterprise document intelligence powered by semantic retrieval and verification so every answer stays grounded in your sources.',
    whyUsed:
      'Used when teams need instant, trustworthy answers over internal PDFs, SOPs, policies, or knowledge bases without retraining a model every time data updates.',
    whatItDoes:
      'Indexes documents into semantic vectors, retrieves the most relevant passages, and verifies exact answer spans with citation checks.',
    problemSolved:
      'Eliminates AI hallucinations and wasted hours searching scattered files—every answer is backed by exact sources or safely declined when evidence is missing.',
    stack: ['RAG', 'Semantic Search', 'Grounding'],
    deliverables: [
      'Intelligent document chunking & semantic vector indexing',
      'Retrieval pipelines with top-k context ranking',
      'Extractive verification & source-level citation grounding',
      'Zero-hallucination refusal guardrails when evidence is absent',
    ],
    diagram: [
      {
        step: '01',
        node: 'Knowledge Base & Chunks',
        detail: 'Structures documents and generates dense semantic embeddings',
      },
      {
        step: '02',
        node: 'Semantic Retrieval',
        detail: 'Retrieves top matching passages by semantic similarity',
      },
      {
        step: '03',
        node: 'Grounding Check',
        detail: 'Validates answer spans and blocks unsupported claims',
      },
      {
        step: '04',
        node: 'Cited Answer',
        detail: 'Delivers verified response with exact source citations',
      },
    ],
    phases: [
      {
        title: 'Knowledge Indexing Design',
        desc: 'Configure chunking strategies and vector embeddings for high recall.',
      },
      {
        title: 'Retrieval & Verification Pipeline',
        desc: 'Wire up semantic retrieval, context assembly, and span verification.',
      },
      {
        title: 'Grounding Audit & Launch',
        desc: 'Stress-test citation accuracy and safe refusal thresholds.',
      },
    ],
  },
  {
    slug: 'machine-learning-predictive-ai',
    code: '04',
    tagline: 'PREDICTIVE MODELING, DEEP LEARNING & FORECASTING SYSTEMS.',
    title: 'Machine Learning & Predictive AI',
    summary:
      'End-to-end machine learning and deep neural networks for churn prediction, price estimation, classification, and time-series forecasting.',
    whyUsed:
      'Used when historical business, pricing, or user behavior data holds patterns that can predict future outcomes faster and more accurately than manual rules.',
    whatItDoes:
      'Engineers clean tabular and time-series features, trains validated predictive and neural models, and delivers real-time risk or forecast scores.',
    problemSolved:
      'Replaces guesswork in pricing, customer retention, and demand forecasting with measurable, backtested predictions.',
    stack: ['Machine Learning', 'Deep Learning', 'Forecasting'],
    deliverables: [
      'Feature engineering pipelines & rigorous validation benchmarks',
      'Predictive classification, regression & deep neural architectures',
      'Time-series trend forecasting with backtested error metrics',
      'Production-ready inference endpoints for live scoring',
    ],
    diagram: [
      {
        step: '01',
        node: 'Structured Signals',
        detail: 'Cleans historical data and engineers leak-free features',
      },
      {
        step: '02',
        node: 'Predictive Architectures',
        detail: 'Trains and tunes predictive models across validation splits',
      },
      {
        step: '03',
        node: 'Backtesting & Metrics',
        detail: 'Audits precision, recall, calibration, and edge cases',
      },
      {
        step: '04',
        node: 'Live Predictions',
        detail: 'Serves real-time forecasts and risk scores',
      },
    ],
    phases: [
      {
        title: 'Data & Feature Audit',
        desc: 'Inspect distributions, remove leakage, and set baseline benchmarks.',
      },
      {
        title: 'Architecture & Tuning',
        desc: 'Compare classical ML and deep learning models for peak generalization.',
      },
      {
        title: 'Production Scoring',
        desc: 'Deploy validated pipelines for real-time or batch inference.',
      },
    ],
  },
  {
    slug: 'computer-vision-visual-ai',
    code: '05',
    tagline: 'IMAGE CLASSIFICATION, DIAGNOSTIC AI & VISUAL HEATMAPS.',
    title: 'Computer Vision & Visual AI',
    summary:
      'Deep vision models for image classification, diagnostic scan analysis, and visual localization heatmaps.',
    whyUsed:
      'Used when workflows rely on visual inspection—such as medical scans, quality sorting, or visual diagnostics—where speed and explainability matter.',
    whatItDoes:
      'Trains deep convolutional vision architectures and pairs predictions with visual attention heatmaps so reviewers see the exact region behind every score.',
    problemSolved:
      'Eliminates black-box vision predictions and slow manual image screening by providing instant classification with transparent heatmap evidence.',
    stack: ['Computer Vision', 'Visual Heatmaps', 'Diagnostics'],
    deliverables: [
      'Deep vision image classification models',
      'Visual attention heatmaps for transparent review',
      'Domain-safe image preprocessing & model compression',
      'Interactive visual inspection dashboard & scoring',
    ],
    diagram: [
      {
        step: '01',
        node: 'Visual Tensor Prep',
        detail: 'Standardizes image resolution, normalization, and channels',
      },
      {
        step: '02',
        node: 'Vision Backbone',
        detail: 'Extracts spatial features and computes class probabilities',
      },
      {
        step: '03',
        node: 'Attention Heatmap',
        detail: 'Highlights exact image regions driving the prediction',
      },
      {
        step: '04',
        node: 'Score & Visual Overlay',
        detail: 'Delivers predicted class, confidence, and heatmap overlay',
      },
    ],
    phases: [
      {
        title: 'Dataset & Augmentation',
        desc: 'Prepare labeled visual datasets and domain-safe transformations.',
      },
      {
        title: 'Backbone & Heatmap Setup',
        desc: 'Train vision networks and attach spatial localization heatmaps.',
      },
      {
        title: 'Review Interface & Launch',
        desc: 'Deploy fast visual inspection and scoring workflows.',
      },
    ],
  },
];

export const WEB_SERVICES = [
  {
    slug: 'custom-business-websites',
    code: '01',
    tagline: 'HIGH-CONVERTING BRAND & CORPORATE WEB PLATFORMS.',
    title: 'Custom Business Websites',
    summary:
      'Bespoke, responsive business websites crafted with dark luxury aesthetics, fast load times, and clear conversion journeys.',
    whyUsed:
      'Used when growing companies outgrow generic templates and need an authoritative digital presence that builds instant trust with clients.',
    whatItDoes:
      'Designs and engineers tailored multi-page websites with custom layouts, crisp typography, and streamlined lead capture flows.',
    problemSolved:
      'Eliminates generic, slow template sites that lose visitor trust and fail to convert traffic into booked calls.',
    stack: ['Custom Design', 'Responsive', 'Conversion'],
    deliverables: [
      'Custom responsive UI engineered for desktop and mobile',
      'Structured service, showcase, and lead conversion pages',
      'Clean semantic markup and accessible navigation',
      'Production deployment with SSL and custom domain routing',
    ],
    diagram: [
      {
        step: '01',
        node: 'Brand Architecture',
        detail: 'Maps user journey, messaging hierarchy, and page structure',
      },
      {
        step: '02',
        node: 'Interface Engineering',
        detail: 'Builds responsive dark-mode layouts and smooth interactions',
      },
      {
        step: '03',
        node: 'Conversion Flows',
        detail: 'Connects inquiry forms, booking triggers, and analytics',
      },
      {
        step: '04',
        node: 'Global Edge Launch',
        detail: 'Deploys with fast CDN caching and zero-downtime updates',
      },
    ],
    phases: [
      {
        title: 'Wireframe & Visual Direction',
        desc: 'Establish page hierarchy, typography, and brand tone.',
      },
      {
        title: 'Frontend Build & Motion',
        desc: 'Develop responsive pages with refined micro-interactions.',
      },
      {
        title: 'QA & Domain Launch',
        desc: 'Audit responsiveness, speed, and launch on production.',
      },
    ],
  },
  {
    slug: '3d-interactive-web-experiences',
    code: '02',
    tagline: 'IMMERSIVE 3D SCENES, INTERACTIVE SHOWCASES & SPATIAL MOTION.',
    title: '3D Interactive Web Experiences',
    summary:
      'Interactive 3D product showcases, spatial animations, and scroll-choreographed storytelling that make brands unforgettable.',
    whyUsed:
      'Used when flagship products, portfolios, or launches need visual depth and tactile interactivity that flat pages simply cannot deliver.',
    whatItDoes:
      'Integrates real-time 3D scenes, physics-driven carousels, and GPU-accelerated scroll choreography directly inside the browser.',
    problemSolved:
      'Solves flat, forgettable user engagement by turning passive visitors into active explorers who stay longer on your site.',
    stack: ['3D Web', 'Interactive Motion', 'Spatial UI'],
    deliverables: [
      'Real-time 3D scenes with camera and cursor interactivity',
      'Smooth scroll-triggered animations and spatial transitions',
      'Optimized asset compression for 60fps performance',
      'Graceful mobile fallbacks across all screen sizes',
    ],
    diagram: [
      {
        step: '01',
        node: '3D Scene & Lighting',
        detail: 'Sets up materials, camera angles, and ambient reflections',
      },
      {
        step: '02',
        node: 'Motion Choreography',
        detail: 'Binds scroll, hover, and drag physics to scene states',
      },
      {
        step: '03',
        node: 'Frame Optimization',
        detail: 'Tunes shaders and textures for smooth 60fps playback',
      },
      {
        step: '04',
        node: 'Interactive Delivery',
        detail: 'Ships responsive 3D experience across desktop and mobile',
      },
    ],
    phases: [
      {
        title: 'Concept & Interaction Storyboard',
        desc: 'Plan 3D focal points, camera paths, and user triggers.',
      },
      {
        title: '3D & Motion Implementation',
        desc: 'Build interactive scenes with responsive viewport scaling.',
      },
      {
        title: 'Performance Tuning',
        desc: 'Optimize frame rates and memory usage before release.',
      },
    ],
  },
  {
    slug: 'full-stack-web-applications',
    code: '03',
    tagline: 'SCALABLE WEB APPS, DASHBOARDS & CLIENT PORTALS.',
    title: 'Full-Stack Web Applications',
    summary:
      'End-to-end web applications, client portals, and real-time dashboards with secure authentication and reliable backend workflows.',
    whyUsed:
      'Used when businesses need custom internal tools, SaaS platforms, or client dashboards tailored to their exact operational logic.',
    whatItDoes:
      'Architects complete frontend interfaces paired with structured databases, role-based access, and automated backend workflows.',
    problemSolved:
      'Replaces messy spreadsheets and disconnected tools with a single, fast web platform built around your workflow.',
    stack: ['Full-Stack', 'Portals', 'Dashboards'],
    deliverables: [
      'Complete frontend and backend application architecture',
      'Secure user authentication, roles, and protected routes',
      'Structured database schemas and real-time state updates',
      'Automated notifications, webhooks, and admin controls',
    ],
    diagram: [
      {
        step: '01',
        node: 'Client Interface',
        detail: 'Responsive views, forms, and live dashboard components',
      },
      {
        step: '02',
        node: 'Application Layer',
        detail: 'Handles auth, validation, and business logic securely',
      },
      {
        step: '03',
        node: 'Data Persistence',
        detail: 'Stores structured records with reliable backups',
      },
      {
        step: '04',
        node: 'Automated Workflows',
        detail: 'Triggers emails, webhooks, and real-time status updates',
      },
    ],
    phases: [
      {
        title: 'System & Data Modeling',
        desc: 'Define user roles, data entities, and core workflows.',
      },
      {
        title: 'Full-Stack Engineering',
        desc: 'Build UI views, API endpoints, and database integrations.',
      },
      {
        title: 'Security Audit & Deployment',
        desc: 'Verify permissions, test edge cases, and deploy live.',
      },
    ],
  },
  {
    slug: 'ecommerce-booking-platforms',
    code: '04',
    tagline: 'CUSTOM STOREFRONTS, CATALOGS & AUTOMATED BOOKING SYSTEMS.',
    title: 'E-Commerce & Booking Platforms',
    summary:
      'High-speed product catalogs, dealership showcases, and automated appointment booking platforms built for effortless checkout.',
    whyUsed:
      'Used when businesses want full control over their storefront or booking experience without bloated plugins or slow checkout flows.',
    whatItDoes:
      'Builds dynamic inventory catalogs, instant filtering, and automated scheduling workflows that sync directly with your team.',
    problemSolved:
      'Eliminates abandoned carts and scheduling friction with instant browsing and one-click inquiry or booking flows.',
    stack: ['Commerce', 'Booking', 'Catalogs'],
    deliverables: [
      'Dynamic product or inventory showcase with instant search',
      'Automated appointment and consultation scheduling flows',
      'Mobile-first checkout and inquiry capture',
      'Admin inventory management and order notifications',
    ],
    diagram: [
      {
        step: '01',
        node: 'Catalog Discovery',
        detail: 'Fast filtering, visual previews, and clear specifications',
      },
      {
        step: '02',
        node: 'Selection & Slot Sync',
        detail: 'Checks real-time availability or item configuration',
      },
      {
        step: '03',
        node: 'Frictionless Checkout',
        detail: 'Captures order or booking details in minimal steps',
      },
      {
        step: '04',
        node: 'Instant Confirmation',
        detail: 'Sends automated alerts and logs records for your team',
      },
    ],
    phases: [
      {
        title: 'Catalog & Flow Architecture',
        desc: 'Structure product categories, filters, and booking steps.',
      },
      {
        title: 'Storefront & Booking Build',
        desc: 'Implement fast browsing views and automated confirmations.',
      },
      {
        title: 'Conversion Testing & Launch',
        desc: 'Test mobile checkout paths and go live.',
      },
    ],
  },
  {
    slug: 'technical-seo-search-visibility',
    code: '05',
    tagline: 'TECHNICAL SEO, STRUCTURED SCHEMA & ORGANIC SEARCH GROWTH.',
    title: 'Technical SEO & Search Visibility',
    summary:
      'Search-engineered site architecture, rich schema markup, semantic metadata, and clean indexing so high-intent clients find you organically.',
    whyUsed:
      'Used when great websites stay invisible on Google because of poor crawlability, missing structured data, or weak on-page hierarchy.',
    whatItDoes:
      'Audits and engineers clean URL structures, structured data, dynamic sitemaps, social previews, and keyword-aligned content architecture.',
    problemSolved:
      'Eliminates reliance on expensive paid ads by building compounding organic search visibility and higher click-through rates.',
    stack: ['Technical SEO', 'Schema Markup', 'Search Growth'],
    deliverables: [
      'Complete technical SEO audit and crawlability optimization',
      'Rich structured data, dynamic sitemaps & indexing rules',
      'Semantic heading hierarchy, meta tags & social preview cards',
      'Search indexing setup and keyword landing structure',
    ],
    diagram: [
      {
        step: '01',
        node: 'Crawl & Index Audit',
        detail: 'Fixes canonical tags, sitemaps, and indexing bottlenecks',
      },
      {
        step: '02',
        node: 'Semantic Structure',
        detail: 'Aligns headings, internal links, and search intent pages',
      },
      {
        step: '03',
        node: 'Rich Schema & Meta',
        detail: 'Adds structured data for enhanced search result snippets',
      },
      {
        step: '04',
        node: 'Organic Ranking Growth',
        detail: 'Tracks impressions, click-through rate, and keyword climbs',
      },
    ],
    phases: [
      {
        title: 'Technical & Content Audit',
        desc: 'Identify indexing blockers, metadata gaps, and keyword opportunities.',
      },
      {
        title: 'On-Page & Schema Implementation',
        desc: 'Deploy structured markup, clean URLs, and optimized landing pages.',
      },
      {
        title: 'Indexing & Search Monitoring',
        desc: 'Submit sitemaps and verify search visibility improvements.',
      },
    ],
  },
  {
    slug: 'performance-core-web-vitals',
    code: '06',
    tagline: 'SUB-SECOND LOAD SPEEDS, CORE WEB VITALS & EDGE CACHING.',
    title: 'Performance & Core Web Vitals',
    summary:
      'Speed optimization, bundle reduction, image compression, and global edge caching to hit top Lighthouse and Core Web Vitals scores.',
    whyUsed:
      'Used when heavy scripts, unoptimized media, or slow servers cause visitors to bounce and hurt search rankings.',
    whatItDoes:
      'Eliminates render-blocking assets, optimizes fonts and media delivery, and configures edge caching for instant page transitions.',
    problemSolved:
      'Stops visitor drop-off caused by sluggish load times while boosting both conversion rates and Google search rankings.',
    stack: ['Speed Optimization', 'Core Web Vitals', 'Edge Caching'],
    deliverables: [
      'Core Web Vitals optimization (LCP, INP, CLS)',
      'Asset compression, lazy loading & code splitting',
      'Global CDN edge caching and header tuning',
      'Before-and-after performance verification',
    ],
    diagram: [
      {
        step: '01',
        node: 'Bottleneck Profiling',
        detail: 'Pinpoints heavy scripts, layout shifts, and slow requests',
      },
      {
        step: '02',
        node: 'Asset & Code Trim',
        detail: 'Compresses media, defers non-critical code, and locks layouts',
      },
      {
        step: '03',
        node: 'Edge Cache Delivery',
        detail: 'Serves static and dynamic routes from nearest global nodes',
      },
      {
        step: '04',
        node: 'Sub-Second Load',
        detail: 'Delivers instant interactions and green Core Web Vitals',
      },
    ],
    phases: [
      {
        title: 'Performance Profiling',
        desc: 'Measure real load waterfalls and Core Web Vitals baselines.',
      },
      {
        title: 'Optimization & Caching',
        desc: 'Trim bundle weight, optimize media, and configure edge rules.',
      },
      {
        title: 'Benchmark Verification',
        desc: 'Validate speed gains across mobile and desktop connections.',
      },
    ],
  },
];

export const AUTOMATION_SERVICES = [
  {
    slug: 'ai-voice-receptionists',
    code: '01',
    tagline: '24/7 NATURAL VOICE CALL HANDLING & INSTANT SCHEDULING.',
    title: 'AI Voice Receptionists',
    summary:
      'Human-sounding AI voice agents that answer inbound calls, qualify callers, handle FAQs, and book appointments around the clock.',
    whyUsed:
      'Used when businesses lose high-value callers to voicemail, busy phone lines, or after-hours closures.',
    whatItDoes:
      'Listens to live callers in real time, understands intent naturally, checks calendar availability, and books or routes calls automatically.',
    problemSolved:
      'Eliminates missed phone calls and front-desk overload so every single caller gets an immediate, helpful response 24/7.',
    stack: ['Voice AI', 'Call Routing', '24/7 Reception'],
    deliverables: [
      'Custom-trained inbound & outbound AI voice receptionist',
      'Live calendar availability lookup and instant appointment booking',
      'Smart call transfer to human staff for urgent cases',
      'Full call transcripts, recordings & structured summaries',
    ],
    diagram: [
      {
        step: '01',
        node: 'Inbound Call Pickup',
        detail: 'Answers immediately with natural conversational greeting',
      },
      {
        step: '02',
        node: 'Intent & Qualification',
        detail: 'Understands caller needs, answers questions, and gathers details',
      },
      {
        step: '03',
        node: 'Live Schedule Sync',
        detail: 'Checks open slots and locks in confirmed appointments',
      },
      {
        step: '04',
        node: 'Summary & Alert',
        detail: 'Sends instant confirmation and logs call notes for staff',
      },
    ],
    phases: [
      {
        title: 'Call Script & Persona Design',
        desc: 'Define greeting tone, qualification questions, and transfer rules.',
      },
      {
        title: 'Voice & Calendar Integration',
        desc: 'Connect live scheduling, notifications, and fallback routing.',
      },
      {
        title: 'Live Call Testing & Launch',
        desc: 'Test real call scenarios and deploy on your business line.',
      },
    ],
  },
  {
    slug: 'dental-clinic-booking-automation',
    code: '02',
    tagline: 'AUTOMATED PATIENT SCHEDULING, REMINDERS & CLINIC TRIAGE.',
    title: 'Dental & Clinic Automation',
    summary:
      'End-to-end patient intake, appointment scheduling, recall reminders, and no-show reduction built specifically for dental and medical clinics.',
    whyUsed:
      'Used when clinic receptionists spend hours on repetitive booking calls, rescheduling requests, and manual patient follow-ups.',
    whatItDoes:
      'Automates new patient intake, books treatment slots across phone and chat, and sends timely confirmation and hygiene recall reminders.',
    problemSolved:
      'Cuts costly no-shows, fills empty chair time, and frees front-desk staff to focus on patients inside the clinic.',
    stack: ['Clinic Workflows', 'Patient Intake', 'No-Show Reduction'],
    deliverables: [
      '24/7 patient appointment booking and rescheduling assistant',
      'Automated SMS/WhatsApp reminders and confirmation workflows',
      'Structured patient intake summaries sent straight to clinic staff',
      'Automated 6-month checkup and follow-up recall sequences',
    ],
    diagram: [
      {
        step: '01',
        node: 'Patient Inquiry',
        detail: 'Captures treatment need, urgency, and preferred visit time',
      },
      {
        step: '02',
        node: 'Slot Verification',
        detail: 'Matches treatment duration with available clinic chairs',
      },
      {
        step: '03',
        node: 'Automated Reminders',
        detail: 'Sends confirmation and pre-visit reminders automatically',
      },
      {
        step: '04',
        node: 'Staff Handoff Log',
        detail: 'Delivers clean patient summary to reception inbox',
      },
    ],
    phases: [
      {
        title: 'Clinic Workflow Mapping',
        desc: 'Map treatment types, slot durations, and urgent triage rules.',
      },
      {
        title: 'Booking & Reminder Build',
        desc: 'Set up patient scheduling, confirmations, and staff alerts.',
      },
      {
        title: 'Clinic Go-Live & Tuning',
        desc: 'Verify smooth front-desk handoffs and launch 24/7 intake.',
      },
    ],
  },
  {
    slug: 'hotel-hospitality-concierge-automation',
    code: '03',
    tagline: 'AUTOMATED ROOM BOOKINGS, GUEST CONCIERGE & CHECK-IN FLOWS.',
    title: 'Hotel & Hospitality Automation',
    summary:
      '24/7 digital concierge that handles room availability, reservation inquiries, check-in details, and guest service requests effortlessly.',
    whyUsed:
      'Used when hotels and resorts receive constant repetitive questions about room rates, check-in times, amenities, and local recommendations.',
    whatItDoes:
      'Responds instantly to guests across web, chat, and voice—answering property FAQs, capturing reservations, and routing housekeeping requests.',
    problemSolved:
      'Eliminates slow reservation replies, boosts direct bookings without third-party commission fees, and elevates guest satisfaction.',
    stack: ['Hospitality AI', 'Direct Bookings', 'Guest Concierge'],
    deliverables: [
      '24/7 multilingual reservation and property FAQ assistant',
      'Automated pre-arrival instructions and check-in reminders',
      'Instant routing for room service, housekeeping & maintenance requests',
      'Post-stay feedback and review collection automation',
    ],
    diagram: [
      {
        step: '01',
        node: 'Guest Inquiry',
        detail: 'Handles room questions, dates, and amenity details instantly',
      },
      {
        step: '02',
        node: 'Direct Reservation',
        detail: 'Captures booking request and sends instant confirmation',
      },
      {
        step: '03',
        node: 'In-Stay Concierge',
        detail: 'Routes guest requests directly to the right hotel team',
      },
      {
        step: '04',
        node: 'Post-Stay Follow-Up',
        detail: 'Automates checkout thank-yous and guest review prompts',
      },
    ],
    phases: [
      {
        title: 'Property Knowledge Setup',
        desc: 'Structure room tiers, policies, amenities, and local guides.',
      },
      {
        title: 'Concierge & Booking Flows',
        desc: 'Automate reservation capture, pre-arrival alerts, and routing.',
      },
      {
        title: 'Guest Experience Launch',
        desc: 'Test guest journeys and deploy across your channels.',
      },
    ],
  },
  {
    slug: 'email-triage-outreach-automation',
    code: '04',
    tagline: 'SMART INBOX TRIAGE, DRAFTING & PERSONALIZED FOLLOW-UPS.',
    title: 'Email Triage & Outreach Automation',
    summary:
      'Intelligent email workflows that categorize incoming messages, draft context-aware replies, and run personalized follow-up sequences.',
    whyUsed:
      'Used when founders and sales teams drown in overflowing inboxes or lose deals because manual follow-ups slip through the cracks.',
    whatItDoes:
      'Classifies inbound emails by urgency, extracts key action items, prepares tailored reply drafts, and automates timed follow-ups.',
    problemSolved:
      'Saves hours of daily inbox management and ensures every warm prospect or client email gets a fast, accurate response.',
    stack: ['Inbox Triage', 'Smart Drafting', 'Follow-Up Flows'],
    deliverables: [
      'Automated inbox classification for leads, support, and billing',
      'Context-aware reply drafts grounded in your company knowledge',
      'Multi-step personalized follow-up sequences that stop on reply',
      'Daily priority digest and instant alerts for high-value inquiries',
    ],
    diagram: [
      {
        step: '01',
        node: 'Inbound Classification',
        detail: 'Tags incoming emails by intent, sender priority, and urgency',
      },
      {
        step: '02',
        node: 'Context Extraction',
        detail: 'Pulls thread history and relevant policy or pricing details',
      },
      {
        step: '03',
        node: 'Smart Reply / Sequence',
        detail: 'Prepares accurate response draft or triggers follow-up',
      },
      {
        step: '04',
        node: 'Approval & Tracking',
        detail: 'Logs outcomes and halts automation the moment a reply arrives',
      },
    ],
    phases: [
      {
        title: 'Inbox Rules & Tone Setup',
        desc: 'Define priority labels, approval gates, and brand voice.',
      },
      {
        title: 'Triage & Sequence Build',
        desc: 'Wire up automated classification, drafting, and follow-ups.',
      },
      {
        title: 'Safe Rollout & Monitoring',
        desc: 'Run in draft-review mode first, then enable full automation.',
      },
    ],
  },
  {
    slug: 'lead-qualification-crm-sync',
    code: '05',
    tagline: 'INSTANT LEAD SCORING, ENRICHMENT & AUTOMATED CRM UPDATES.',
    title: 'Lead Qualification & CRM Sync',
    summary:
      'Automated speed-to-lead workflows that qualify incoming inquiries within seconds, enrich prospect details, and update your pipeline automatically.',
    whyUsed:
      'Used when marketing generates leads but slow manual qualification lets hot prospects go cold or leaves CRM records incomplete.',
    whatItDoes:
      'Engages new leads immediately, asks qualifying questions, scores buying intent, and syncs clean structured records into your CRM.',
    problemSolved:
      'Cuts lead response time from hours to seconds and keeps your sales pipeline clean without manual data entry.',
    stack: ['Speed-to-Lead', 'Lead Scoring', 'Pipeline Sync'],
    deliverables: [
      'Instant automated response within seconds of form or ad submission',
      'Conversational qualification by budget, timeline, and fit',
      'Automatic CRM contact creation, tagging, and deal stage updates',
      'Instant sales team alerts when high-intent leads book a call',
    ],
    diagram: [
      {
        step: '01',
        node: 'Lead Capture',
        detail: 'Triggers immediately when a prospect submits an inquiry',
      },
      {
        step: '02',
        node: 'Intent Qualification',
        detail: 'Scores fit and gathers key project requirements automatically',
      },
      {
        step: '03',
        node: 'CRM Record Sync',
        detail: 'Creates clean, deduplicated contact and deal entries',
      },
      {
        step: '04',
        node: 'Sales Handoff',
        detail: 'Books discovery call and notifies closer with full context',
      },
    ],
    phases: [
      {
        title: 'Qualification Criteria Setup',
        desc: 'Define ideal client signals, scoring tiers, and routing rules.',
      },
      {
        title: 'Pipeline & Alert Integration',
        desc: 'Connect capture forms, qualification logic, and CRM sync.',
      },
      {
        title: 'Conversion Audit & Launch',
        desc: 'Verify zero data loss and launch instant lead routing.',
      },
    ],
  },
  {
    slug: 'whatsapp-social-support-automation',
    code: '06',
    tagline: 'INSTANT WHATSAPP & DM REPLIES, CATALOGS & ORDER UPDATES.',
    title: 'WhatsApp & Social Support Automation',
    summary:
      'Automated messaging assistants for WhatsApp and social DMs that answer product questions, share catalogs, and capture orders 24/7.',
    whyUsed:
      'Used when customers prefer messaging on WhatsApp or Instagram DMs and expect instant answers instead of waiting hours for a reply.',
    whatItDoes:
      'Handles incoming messages automatically, answers pricing and product questions, books appointments, and escalates complex chats to your team.',
    problemSolved:
      'Turns slow social DMs and WhatsApp chats into an always-on sales and support channel without hiring night-shift agents.',
    stack: ['WhatsApp AI', 'DM Automation', '24/7 Support'],
    deliverables: [
      '24/7 automated WhatsApp & social DM response assistant',
      'Instant product catalog sharing, pricing answers & order capture',
      'Automated order status updates and appointment confirmations',
      'Seamless live-agent takeover whenever human help is needed',
    ],
    diagram: [
      {
        step: '01',
        node: 'Incoming Message',
        detail: 'Receives WhatsApp or social DM inquiry in real time',
      },
      {
        step: '02',
        node: 'Catalog & FAQ Match',
        detail: 'Answers product, pricing, or service questions accurately',
      },
      {
        step: '03',
        node: 'Order / Booking Action',
        detail: 'Captures customer details and confirms order or slot',
      },
      {
        step: '04',
        node: 'Human Escalation',
        detail: 'Hands off complex threads to your team with full history',
      },
    ],
    phases: [
      {
        title: 'Catalog & FAQ Structuring',
        desc: 'Organize products, pricing, and common customer questions.',
      },
      {
        title: 'Messaging Flow Build',
        desc: 'Set up instant replies, booking capture, and team handoff.',
      },
      {
        title: 'Channel Testing & Go-Live',
        desc: 'Test end-to-end chat flows and activate 24/7 messaging.',
      },
    ],
  },
  {
    slug: 'invoice-operations-reporting-automation',
    code: '07',
    tagline: 'AUTOMATED INVOICING, DOCUMENT EXTRACTION & EXECUTIVE REPORTS.',
    title: 'Invoice & Operations Automation',
    summary:
      'Back-office automation that extracts data from receipts and invoices, syncs records, and delivers scheduled operational reports automatically.',
    whyUsed:
      'Used when operations teams waste hours every week copying numbers from PDFs, invoices, and spreadsheets into reports.',
    whatItDoes:
      'Reads incoming documents, validates line items, updates accounting and operational logs, and sends clean weekly performance summaries.',
    problemSolved:
      'Eliminates manual data-entry errors, speeds up billing cycles, and gives leadership real-time visibility without spreadsheet busywork.',
    stack: ['Back-Office AI', 'Document Sync', 'Auto Reporting'],
    deliverables: [
      'Automated data extraction from invoices, receipts, and forms',
      'Validation checks to flag duplicate or mismatched entries',
      'Automated invoice generation and payment reminder workflows',
      'Scheduled daily or weekly executive summary reports',
    ],
    diagram: [
      {
        step: '01',
        node: 'Document Capture',
        detail: 'Ingests incoming invoices, forms, or operational logs',
      },
      {
        step: '02',
        node: 'Structured Extraction',
        detail: 'Extracts line items, totals, dates, and vendor details',
      },
      {
        step: '03',
        node: 'Validation & Sync',
        detail: 'Checks accuracy and updates master records automatically',
      },
      {
        step: '04',
        node: 'Executive Summary',
        detail: 'Delivers clean operational metrics on schedule',
      },
    ],
    phases: [
      {
        title: 'Document & Report Audit',
        desc: 'Identify repetitive data entry and reporting bottlenecks.',
      },
      {
        title: 'Extraction & Sync Pipeline',
        desc: 'Build automated parsing, validation rules, and report templates.',
      },
      {
        title: 'Accuracy Audit & Launch',
        desc: 'Verify field accuracy against historical files and deploy.',
      },
    ],
  },
];

export const ALL_SERVICES = [...SERVICES, ...WEB_SERVICES, ...AUTOMATION_SERVICES];