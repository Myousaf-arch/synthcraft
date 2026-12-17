'use client';

import { useState, useEffect } from 'react';

const ENTERPRISE_BRANDS = [
  {
    company: '7 Cups',
    tag: 'HEALTHCARE AI',
    logo: '/7 cups.png',
    avatar: '/glen-moriarty.jpg',
    quote:
      'I appreciate their attention to detail, flexible approach, and a high degree of expertise.',
    author: 'Glen Moriarty',
    role: 'FOUNDER AND CEO / 7CUPS',
    initials: 'GM',
  },
  {
    company: 'HelloFresh',
    tag: 'GLOBAL COMMERCE',
    logo: '/hello fresh logo.png',
    avatar: '/AlexanderKorbin.jpg',
    quote:
      'The trainers are always very helpful and supportive. It really makes a difference!',
    author: 'Artem Musiienko',
    role: 'STAFF ENG / HELLO FRESH',
    initials: 'AM',
  },
  {
    company: 'Teamwork',
    tag: 'SAAS PLATFORM',
    logo: '/teamwork.jpg',
    avatar: '/Engr-Emeka-Okwuosa.jpg',
    quote:
      'Direct access to engineers who ship clean, reliable systems under tight product timelines.',
    author: 'Emeka Okwuosa',
    role: 'PRINCIPAL ENG / TEAMWORK',
    initials: 'EO',
  },
  {
    company: 'Kaggle',
    tag: 'ML & DATA',
    logo: '/kaggle.png',
    avatar: '/jin chung.jpg',
    quote:
      'I recommend them as a trusted tech partner for running complex projects.',
    author: 'Jin Chung',
    role: 'CO-FOUNDER, CTO / KAGGLE',
    initials: 'JC',
  },
  {
    company: 'MLS',
    tag: 'SPORTS & MEDIA',
    logo: '/mls.jpg',
    avatar: '/Brian Aznar.jpg',
    quote:
      'Their engineers proved to be a crucial part of our mobile app relaunch project.',
    author: 'Brian Aznar',
    role: 'ENGINEERING DIRECTOR / MLS',
    initials: 'BA',
  },
];

const LOCAL_CLIENTS = [
  {
    company: 'Aesthetic Hub',
    tag: 'CLINIC',
    quote:
      'Before this, our receptionist was replying to WhatsApp messages until 11 PM just to confirm appointments. Now bookings go straight onto our calendar automatically.',
    author: 'Dr. Romana Tariq',
    role: 'Founder / Aesthetic Hub',
    initials: 'RT',
  },
  {
    company: 'Taqwa Motors',
    tag: 'AUTOMOTIVE',
    quote:
      'Customers used to message asking for car specs and prices and drop off when we replied late. The new site and instant WhatsApp responder actually turned those inquiries into showroom visits.',
    author: 'Usman Siddiqui',
    role: 'Managing Director / Taqwa Motors',
    initials: 'US',
  },
  {
    company: 'CartPulse',
    tag: 'E-COMMERCE',
    quote:
      'We tried two freelancers before SynthCraft who couldn’t keep our price scraper running past a week. These guys built a clean backend that hasn’t broken once.',
    author: 'Bilal Ahmed',
    role: 'Co-Founder / CartPulse',
    initials: 'BA',
  },
  {
    company: 'MedDesk AI',
    tag: 'HEALTH TECH',
    quote:
      'Our internal doc search was pulling wrong numbers from PDFs. They fixed the retrieval pipeline and showed us where every answer came from in the source files.',
    author: 'Hannah Lindqvist',
    role: 'Product Lead / MedDesk AI',
    initials: 'HL',
  },
  {
    company: 'Al-Noor Diagnostics',
    tag: 'LAB & HEALTH',
    quote:
      'Patients kept calling the front desk just to check if their lab reports were ready. Automating the status lookup on WhatsApp saved our staff hours every day.',
    author: 'Tariq Mehmood',
    role: 'Operations Head / Al-Noor Diagnostics',
    initials: 'TM',
  },
  {
    company: 'Prime Estate Co.',
    tag: 'REAL ESTATE',
    quote:
      'Most leads from our ads were going cold because agents followed up the next morning. Now every inquiry gets qualified and assigned within thirty seconds.',
    author: 'Zainab Farooq',
    role: 'Director / Prime Estate Co.',
    initials: 'ZF',
  },
  {
    company: 'Khyber Logistics',
    tag: 'SUPPLY CHAIN',
    quote:
      'We were still matching shipment receipts manually in Excel every evening. They built a simple upload tool that extracts the fields and flags mismatches automatically.',
    author: 'Kamran Qureshi',
    role: 'GM Operations / Khyber Logistics',
    initials: 'KQ',
  },
  {
    company: 'SkinCraft Studio',
    tag: 'WELLNESS',
    quote:
      'Honestly didn’t expect a full website plus automated reminder system to be live in under two weeks, and our team didn’t need any technical training to use it.',
    author: 'Ayesha Malik',
    role: 'Co-Founder / SkinCraft Studio',
    initials: 'AM',
  },
];

function SafeImage({
  src,
  alt,
  fallback,
  fallbackTextClass = 'text-white',
  className,
  wrapperClass,
}) {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={wrapperClass}>
        <span className={`font-mono text-xs font-bold ${fallbackTextClass}`}>
          {fallback}
        </span>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <img
        src={encodeURI(src)}
        alt={alt}
        loading="eager"
        onError={() => setError(true)}
        className={className}
      />
    </div>
  );
}

export default function ClientsCarousel() {
  const [enterpriseIndex, setEnterpriseIndex] = useState(0);
  const [enterprisePaused, setEnterprisePaused] = useState(false);

  const [localIndex, setLocalIndex] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);

  const enterpriseTotal = ENTERPRISE_BRANDS.length;
  const localTotal = LOCAL_CLIENTS.length;

  useEffect(() => {
    if (enterprisePaused) return;
    const timer = setInterval(() => {
      setEnterpriseIndex((prev) => (prev + 1) % enterpriseTotal);
    }, 3200);
    return () => clearInterval(timer);
  }, [enterprisePaused, enterpriseTotal]);

  useEffect(() => {
    if (localPaused) return;
    const timer = setInterval(() => {
      setLocalIndex((prev) => (prev + 1) % localTotal);
    }, 3800);
    return () => clearInterval(timer);
  }, [localPaused, localTotal]);

  const visibleEnterprise = Array.from({ length: 4 }, (_, offset) => {
    return ENTERPRISE_BRANDS[(enterpriseIndex + offset) % enterpriseTotal];
  });

  const visibleLocal = Array.from({ length: 4 }, (_, offset) => {
    return LOCAL_CLIENTS[(localIndex + offset) % localTotal];
  });

  return (
    <>
      {/* SECTION 1: Auto-Rotating Enterprise Brands */}
      <section
        className="py-24 sm:py-32 border-t border-white/[0.08]"
        onMouseEnter={() => setEnterprisePaused(true)}
        onMouseLeave={() => setEnterprisePaused(false)}
      >
        <div className="w-full px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-400 mb-3">
              CLIENTS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              Trusted by engineering teams at scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border border-white/[0.12] rounded-2xl overflow-hidden bg-[#0e0e14]/85 backdrop-blur-md divide-y md:divide-y-0 md:divide-x divide-white/[0.12]">
            {visibleEnterprise.map((item) => (
              <div
                key={item.company}
                className="flex flex-col justify-between transition-all duration-300"
              >
                {/* Row 1: Company Logo + Name */}
                <div className="px-6 sm:px-7 py-5 border-b border-white/[0.1] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SafeImage
                      src={item.logo}
                      alt={`${item.company} logo`}
                      fallback={item.initials}
                      fallbackTextClass="text-black"
                      wrapperClass="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0"
                      className="w-full h-full object-contain"
                    />
                    <span className="font-display text-lg font-bold tracking-tight text-white truncate">
                      {item.company}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase shrink-0">
                    {item.tag}
                  </span>
                </div>

                {/* Row 2: Quote */}
                <div className="px-6 sm:px-7 py-7 sm:py-8 flex-1 min-h-[190px]">
                  <span
                    aria-hidden="true"
                    className="block font-display text-3xl leading-none text-zinc-600 mb-3 select-none"
                  >
                    &ldquo;
                  </span>
                  <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                {/* Row 3: Portrait Photo + Author & Role */}
                <div className="px-6 sm:px-7 py-5 border-t border-white/[0.1] flex items-center gap-3.5 bg-white/[0.015]">
                  <SafeImage
                    src={item.avatar}
                    alt={item.author}
                    fallback={item.initials}
                    fallbackTextClass="text-white"
                    wrapperClass="w-11 h-11 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center overflow-hidden shrink-0"
                    className="w-full h-full object-cover grayscale"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {item.author}
                    </div>
                    <div className="text-xs text-zinc-400 truncate">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Auto-Rotating Local Clients */}
      <section
        className="py-24 sm:py-32 border-t border-white/[0.08]"
        onMouseEnter={() => setLocalPaused(true)}
        onMouseLeave={() => setLocalPaused(false)}
      >
        <div className="w-full px-5 sm:px-8">
          <div className="max-w-3xl mb-14 sm:mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-400 mb-3">
              LOCAL CLIENTS
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.1]">
              Trusted by local businesses &amp; founders.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border border-white/[0.12] rounded-2xl overflow-hidden bg-[#0e0e14]/85 backdrop-blur-md divide-y md:divide-y-0 md:divide-x divide-white/[0.12]">
            {visibleLocal.map((item) => (
              <div
                key={`${item.company}-${item.author}`}
                className="flex flex-col justify-between transition-all duration-300"
              >
                <div className="px-6 sm:px-7 py-6 border-b border-white/[0.1] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-white inline-block" />
                    <span className="font-display text-lg font-bold tracking-tight text-white">
                      {item.company}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                    {item.tag}
                  </span>
                </div>

                <div className="px-6 sm:px-7 py-7 sm:py-8 flex-1 min-h-[190px]">
                  <span
                    aria-hidden="true"
                    className="block font-display text-3xl leading-none text-zinc-600 mb-3 select-none"
                  >
                    &ldquo;
                  </span>
                  <p className="text-sm sm:text-[15px] text-zinc-200 leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="px-6 sm:px-7 py-5 border-t border-white/[0.1] flex items-center gap-3.5 bg-white/[0.015]">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.08] border border-white/15 flex items-center justify-center font-mono text-xs font-bold text-white shrink-0">
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">
                      {item.author}
                    </div>
                    <div className="text-xs text-zinc-400 truncate">
                      {item.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}