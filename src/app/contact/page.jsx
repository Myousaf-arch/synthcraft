'use client';

import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+92', label: '🇵🇰 PK (+92)' },
  { code: '+1', label: '🇺🇸 US/CA (+1)' },
  { code: '+44', label: '🇬🇧 UK (+44)' },
  { code: '+971', label: '🇦🇪 UAE (+971)' },
  { code: '+966', label: '🇸🇦 KSA (+966)' },
  { code: '+974', label: '🇶🇦 QA (+974)' },
  { code: '+965', label: '🇰🇼 KW (+965)' },
  { code: '+968', label: '🇴🇲 OM (+968)' },
  { code: '+973', label: '🇧🇭 BH (+973)' },
  { code: '+91', label: '🇮🇳 IN (+91)' },
  { code: '+61', label: '🇦🇺 AU (+61)' },
  { code: '+49', label: '🇩🇪 DE (+49)' },
  { code: '+33', label: '🇫🇷 FR (+33)' },
  { code: '+31', label: '🇳🇱 NL (+31)' },
  { code: '+46', label: '🇸🇪 SE (+46)' },
  { code: '+41', label: '🇨🇭 CH (+41)' },
  { code: '+90', label: '🇹🇷 TR (+90)' },
  { code: '+60', label: '🇲🇾 MY (+60)' },
  { code: '+65', label: '🇸🇬 SG (+65)' },
  { code: '+81', label: '🇯🇵 JP (+81)' },
  { code: '+82', label: '🇰🇷 KR (+82)' },
  { code: '+27', label: '🇿🇦 ZA (+27)' },
  { code: '+55', label: '🇧🇷 BR (+55)' },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    countryCode: '+92',
    phone: '',
    company: '',
    service: 'Creative / Custom Idea',
    budget: '$1,000 – $3,000',
    message: '',
  });

  const [status, setStatus] = useState({ type: 'idle', text: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending your email...' });

    const fullPhone = form.phone.trim()
      ? `${form.countryCode} ${form.phone.trim()}`
      : 'Not provided';

    try {
      const res = await fetch('https://formsubmit.co/ajax/SynthCraft.dev@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New SynthCraft Inquiry: ${form.service} (${form.name})`,
          _template: 'table',
          _captcha: 'false',
          Name: form.name,
          Email: form.email,
          Phone: fullPhone,
          'Company / Project': form.company.trim() || 'Not provided',
          'Engagement Type': form.service,
          'Estimated Budget': form.budget,
          'Project Brief & Goals': form.message,
        }),
      });

      const data = await res.json();

      if (!res.ok || data.success === 'false') {
        throw new Error(data.message || 'Could not send email.');
      }

      setStatus({
        type: 'success',
        text: 'Your email has been sent. The team will get to you shortly.',
      });

      setForm({
        name: '',
        email: '',
        countryCode: '+92',
        phone: '',
        company: '',
        service: 'Creative / Custom Idea',
        budget: '$1,000 – $3,000',
        message: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Something went wrong. Please email SynthCraft.dev@gmail.com directly.',
      });
    }
  }

  return (
    <div className="py-12 sm:py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mb-10 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 font-semibold mb-3">
            Start a Project
          </p>
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 sm:mb-5">
            Let&apos;s scope what you&apos;re building
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Share a quick overview of your product, AI workflow, or creative idea. No long
            discovery calls required to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#0e0e14]/90 border border-white/[0.08] p-6 sm:p-8 md:p-9 space-y-5 backdrop-blur-sm"
          >
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                />
              </div>
            </div>

            {/* Row 2: Phone Number with Country Code Dropdown (Default Pakistan +92) */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Phone / WhatsApp Number
              </label>
              <div className="flex gap-2.5">
                <select
                  aria-label="Country Code"
                  value={form.countryCode}
                  onChange={(e) => setForm({ ...form, countryCode: e.target.value })}
                  className="w-36 sm:w-40 shrink-0 rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-3 py-3 text-sm text-white outline-none transition-colors"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="300 1234567"
                  className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                />
              </div>
            </div>

            {/* Row 3: Optional Company & Optional Engagement Type (Default: Creative / Custom Idea) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Company / Project <span className="text-zinc-600 normal-case font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Acme Labs"
                  className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                  Engagement Type <span className="text-zinc-600 normal-case font-normal">(Optional)</span>
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white outline-none transition-colors"
                >
                  <option value="Creative / Custom Idea">Creative / Custom Idea</option>
                  <option value="AI Agent & RAG Workflow">AI Agent &amp; RAG Workflow</option>
                  <option value="Full-Stack Web Application">Full-Stack Web Application</option>
                  <option value="Business & Voice Automation">Business &amp; Voice Automation</option>
                  <option value="Rapid MVP Sprint (2–4 Weeks)">Rapid MVP Sprint (2–4 Weeks)</option>
                  <option value="Monthly Engineering Retainer">Monthly Engineering Retainer</option>
                </select>
              </div>
            </div>

            {/* Row 4: Estimated Budget */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Estimated Budget
              </label>
              <select
                value={form.budget}
                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white outline-none transition-colors"
              >
                <option>Under $1,000</option>
                <option>$1,000 – $3,000</option>
                <option>$3,000 – $7,500</option>
                <option>$7,500+</option>
              </select>
            </div>

            {/* Row 5: Project Brief & Goals */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Project Brief &amp; Goals *
              </label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us what you're building, any creative idea in your head, key features needed, and your target timeline..."
                className="w-full rounded-xl bg-[#07070a] border border-white/10 focus:border-white px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors resize-none"
              />
            </div>

            {status.type === 'success' && (
              <div className="flex items-center gap-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 px-4 py-3 text-sm text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{status.text}</span>
              </div>
            )}

            {status.type === 'error' && (
              <div className="flex items-center gap-2.5 rounded-xl bg-rose-950/50 border border-rose-500/30 px-4 py-3 text-sm text-rose-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white hover:bg-zinc-200 disabled:opacity-60 text-black font-semibold shadow-[0_0_28px_rgba(255,255,255,0.2)] transition-all"
            >
              <Send className="w-4 h-4" />
              {status.type === 'loading' ? 'Sending...' : 'Send Project Brief'}
            </button>
          </form>

          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0e0e14]/90 border border-white/[0.08] p-7 space-y-5 backdrop-blur-sm">
              <h2 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h2>

              <a
                href="mailto:SynthCraft.dev@gmail.com"
                className="flex items-start gap-3.5 text-sm text-zinc-300 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Email</div>
                  <div>SynthCraft.dev@gmail.com</div>
                </div>
              </a>

              <div className="flex items-start gap-3.5 text-sm text-zinc-300">
                <MapPin className="w-5 h-5 text-white shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Location &amp; Hours</div>
                  <div className="text-zinc-400">Islamabad, Pakistan · Remote Worldwide (PKT)</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/15 p-7">
              <div className="text-xs font-semibold uppercase tracking-wider text-white mb-2">
                Response Time
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                We typically reply within <strong className="text-white">24 hours</strong> on business
                days with a clear assessment, estimated timeline, and suggested next step.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}