'use client';

import { Monitor, ArrowRight, ExternalLink, Code, CheckCircle2, Mail } from 'lucide-react';
import { projects, localizeProject } from '@/lib/data/projects';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { cn } from '@/lib/utils';
import ProjectSandbox from '@/components/sandboxes/ProjectSandbox';
import { WhatsappIcon } from '@/components/WhatsappIcon';

export default function ReaderModeView() {
  const { toggleViewMode, openWindow } = useDesktopStore();
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I read your portfolio and would like to discuss a project.'
  )}`;

  return (
    <div
      dir={t.dir}
      className={cn(
        'fixed inset-0 z-30 overflow-y-auto bg-zinc-950 pt-14 pb-20 text-white',
        locale === 'ar' && 'font-arabic'
      )}
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-12">
        {/* Hero */}
        <section className="space-y-4 border-b border-white/10 pb-10 pt-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {t.available} · {t.about.location}
            </span>
            <button
              type="button"
              onClick={toggleViewMode}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-300 hover:bg-sky-500/25 transition-colors"
            >
              <Monitor className="h-3.5 w-3.5" /> {t.osMode}
            </button>
          </div>

          <h1 className={cn('text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06]', locale === 'en' && 'font-display')}>
            {t.name}
            <span className="block text-xl sm:text-2xl font-normal text-zinc-400 mt-1.5 font-sans">
              {t.role}
            </span>
          </h1>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300">{t.heroTagline}</p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors"
            >
              <WhatsappIcon className="h-4 w-4" /> {t.services.whatsappDm}
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              {t.nav.resume} <ArrowRight className={cn('h-4 w-4', locale === 'ar' && 'rotate-180')} />
            </a>
          </div>
        </section>

        {/* Case Studies */}
        <section className="space-y-8">
          <h2 className={cn('text-2xl sm:text-3xl font-semibold', locale === 'en' && 'font-display')}>
            {t.projects.heading}
          </h2>

          <div className="space-y-8">
            {projects.map((raw) => {
              const p = localizeProject(raw, locale);
              return (
                <article
                  key={p.id}
                  className="rounded-2xl border border-white/10 bg-zinc-900/40 p-5 sm:p-6 space-y-4"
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
                      <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{p.longDescription}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {p.githubUrl && (
                        <a
                          href={p.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
                        >
                          <Code className="h-3.5 w-3.5" /> {t.projects.code}
                        </a>
                      )}
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-400"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> {t.projects.liveSite}
                        </a>
                      )}
                    </div>
                  </div>

                  {p.sandboxType && <ProjectSandbox type={p.sandboxType} />}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {p.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Services */}
        <section className="space-y-5 border-t border-white/10 pt-10">
          <h2 className={cn('text-2xl sm:text-3xl font-semibold', locale === 'en' && 'font-display')}>
            {t.services.heading}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.services.items.map((s) => (
              <div key={s.title} className="rounded-xl border border-white/10 bg-zinc-900/50 p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span className="font-mono text-xs text-zinc-400">{s.timeline}</span>
                </div>
                <h3 className="text-sm font-semibold text-white">{s.title}</h3>
                <p className="font-mono text-[11px] text-sky-400">{s.tag}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer CTA */}
        <section className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">{t.services.customTitle}</h2>
            <p className="mt-0.5 text-xs text-zinc-400">{t.services.customSub}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openWindow('contact')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              <Mail className="h-3.5 w-3.5" /> {t.services.sendMsg}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <WhatsappIcon className="h-4 w-4" /> {t.services.whatsappDm}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
