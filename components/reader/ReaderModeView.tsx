'use client';

import { Monitor, ArrowRight, ExternalLink, Code, CheckCircle2, Mail } from 'lucide-react';
import { projects } from '@/lib/data/projects';
import { useDesktopStore } from '@/stores/desktopStore';
import ProjectSandbox from '@/components/sandboxes/ProjectSandbox';
import { WhatsappIcon } from '@/components/WhatsappIcon';

const SERVICES_SUMMARY = [
  { title: 'High-Converting E-Commerce', timeline: '1–2 weeks', stack: 'Shopify · Next.js · Bilingual RTL/LTR' },
  { title: 'Cross-Platform Mobile Apps', timeline: '3–4 weeks', stack: 'React Native · Expo · Supabase' },
  { title: 'B2B Landing Pages & UI', timeline: '5–7 days', stack: 'Next.js · Tailwind · Conversion Architecture' },
  { title: 'Advanced SaaS & 3D Web', timeline: '1–2 weeks', stack: 'React · Dashboards · VTK.js / WebGL' },
];

export default function ReaderModeView() {
  const { toggleViewMode, openWindow } = useDesktopStore();

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I read your portfolio and would like to discuss a project.'
  )}`;

  return (
    <div className="fixed inset-0 z-30 overflow-y-auto bg-zinc-950 pt-14 pb-20 text-white">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-16">
        {/* Hero */}
        <section className="space-y-5 border-b border-white/10 pb-12 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Q4 Projects &amp; Retainers · Cairo (GMT+2)
            </span>
            <button
              type="button"
              onClick={toggleViewMode}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/25 transition-colors"
            >
              <Monitor className="h-3.5 w-3.5" /> Switch to Interactive AmmarOS
            </button>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05]">
            Ammar Alaa
            <span className="block text-2xl sm:text-3xl font-normal text-zinc-400 mt-2 font-sans">
              Product Engineer &amp; Software Architect
            </span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300">
            I help founders, brands, and engineering teams ship fast, revenue-focused software: bilingual e-commerce storefronts, zero-friction mobile SaaS apps, modular dashboards, and WebGL 3D medical systems.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              <WhatsappIcon className="h-4 w-4" /> Instant WhatsApp DM
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              View Resume.pdf <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        {/* Case Studies + Inline Playable Sandboxes */}
        <section className="space-y-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
              Selected Commercial Work
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold">
              Shipped Systems &amp; Interactive Proofs
            </h2>
          </div>

          <div className="space-y-10">
            {projects.map((p) => (
              <article
                key={p.id}
                className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] text-sky-300 border border-sky-500/30">
                        {p.deliverableType}
                      </span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300 border border-emerald-500/30">
                        {p.metric}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{p.longDescription}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
                      >
                        <Code className="h-3.5 w-3.5" /> Code
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-400"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live
                      </a>
                    )}
                  </div>
                </div>

                {p.sandboxType && <ProjectSandbox type={p.sandboxType} />}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {p.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="space-y-6 border-t border-white/10 pt-12">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
              Capabilities
            </span>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold">
              How We Can Work Together
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES_SUMMARY.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-white/10 bg-zinc-900/50 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono text-xs text-zinc-400">{s.timeline}</span>
                </div>
                <h3 className="text-base font-semibold text-white">{s.title}</h3>
                <p className="font-mono text-xs text-sky-400">{s.stack}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Ready to build something concrete?</h2>
            <p className="mt-1 text-xs text-zinc-400">
              Reach out via WhatsApp or open the interactive message composer in AmmarOS.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openWindow('contact')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              <Mail className="h-3.5 w-3.5" /> Open Contact Form
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <WhatsappIcon className="h-4 w-4" /> WhatsApp DM
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
