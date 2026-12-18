'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { projects, localizeProject } from '@/lib/data/projects';
import { ProjectCategory } from '@/types/project';
import { cn } from '@/lib/utils';
import { ExternalLink, Star, Layers, ShoppingBag, Smartphone, Layout, BarChart3, Box, Cpu } from 'lucide-react';
import { playUiTick } from '@/lib/utils/sound';

type FilterCategory = 'all' | ProjectCategory;

export default function ProjectsApp() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const soundEnabled = useDesktopStore((s) => s.soundEnabled);
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');

  const localizedProjects = useMemo(
    () => projects.map((p) => ({ raw: p, localized: localizeProject(p, locale) })),
    [locale]
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return localizedProjects;
    return localizedProjects.filter((item) => item.raw.category === selectedCategory);
  }, [selectedCategory, localizedProjects]);

  const counts = useMemo(
    () => ({
      all: projects.length,
      ecommerce: projects.filter((p) => p.category === 'ecommerce').length,
      mobile: projects.filter((p) => p.category === 'mobile').length,
      landing: projects.filter((p) => p.category === 'landing').length,
      saas: projects.filter((p) => p.category === 'saas').length,
      medical: projects.filter((p) => p.category === 'medical').length,
      deepTech: projects.filter((p) => p.category === 'deep-tech').length,
    }),
    []
  );

  const filters: { id: FilterCategory; label: string; count: number; Icon: typeof Layers }[] = [
    { id: 'all', label: t.projects.all, count: counts.all, Icon: Layers },
    { id: 'mobile', label: t.projects.mobile, count: counts.mobile, Icon: Smartphone },
    { id: 'deep-tech', label: t.projects.systems, count: counts.deepTech, Icon: Cpu },
    { id: 'ecommerce', label: t.projects.ecommerce, count: counts.ecommerce, Icon: ShoppingBag },
    { id: 'saas', label: t.projects.saas, count: counts.saas, Icon: BarChart3 },
    { id: 'landing', label: t.projects.landing, count: counts.landing, Icon: Layout },
    { id: 'medical', label: t.projects.medical, count: counts.medical, Icon: Box },
  ];

  return (
    <div
      dir={t.dir}
      className={cn(
        'h-full overflow-y-auto bg-zinc-950 p-6 sm:p-8 text-white',
        locale === 'ar' ? 'font-arabic' : 'font-sans'
      )}
    >
      <header className="mb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className={cn('text-2xl sm:text-3xl font-bold tracking-tight text-white', locale === 'en' && 'font-display')}>
            {t.projects.heading}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-zinc-400">{t.projects.sub}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900/80 p-1">
          {filters.map(({ id, label, count, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSelectedCategory(id)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all',
                selectedCategory === id
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {label} ({count})
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map(({ raw, localized: p }) => (
          <div
            key={p.id}
            data-cursor="Inspect"
            onClick={() => {
              playUiTick(soundEnabled, 'open');
              openWindow('project-detail', { projectId: p.id, project: raw });
            }}
            className="group cursor-pointer flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/70 p-4 sm:p-5 backdrop-blur-md transition-all hover:-translate-y-1 hover:border-sky-500/40 hover:bg-zinc-900 hover:shadow-2xl hover:shadow-sky-500/10"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-zinc-950 border border-white/10 shadow-lg">
                {p.category === 'mobile' && p.screenshots.length > 0 ? (
                  <div className="relative flex h-full w-full items-center justify-center gap-4 bg-linear-to-br from-zinc-900 via-zinc-950 to-zinc-900 px-6 py-4">
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={p.screenshots[0]}
                        alt=""
                        fill
                        aria-hidden
                        className="scale-125 object-cover opacity-25 blur-2xl saturate-150"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    {p.screenshots.slice(0, 2).map((src, idx) => (
                      <div
                        key={src}
                        className={cn(
                          'relative z-10 h-full aspect-[393/852] overflow-hidden rounded-[18px] border-2 border-white/20 bg-black shadow-2xl transition-transform duration-500',
                          idx === 0 ? '-rotate-2 group-hover:rotate-0 group-hover:scale-105' : 'rotate-2 group-hover:rotate-0 group-hover:scale-105'
                        )}
                      >
                        <Image src={src} alt={`${p.shortTitle || p.title} screen ${idx + 1}`} fill className="object-contain" sizes="180px" />
                      </div>
                    ))}
                  </div>
                ) : p.screenshots?.[0] ? (
                  <>
                    <div className="absolute inset-0 overflow-hidden">
                      <Image
                        src={p.screenshots[0]}
                        alt=""
                        fill
                        aria-hidden
                        className="scale-125 object-cover opacity-30 blur-2xl saturate-150"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <Image
                      src={p.screenshots[0]}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-zinc-950/20 to-zinc-950/40" />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-cyan-950 via-zinc-900 to-indigo-950 p-4 text-center">
                    <Box className="h-10 w-10 text-cyan-400 mb-2 transition-transform group-hover:scale-110" />
                    <span className="font-mono text-xs text-cyan-200">{p.metric}</span>
                  </div>
                )}

                <div className="absolute left-3 top-3 z-20">
                  <span className="rounded-lg bg-zinc-950/85 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md border border-white/15 shadow-md">
                    {p.badge}
                  </span>
                </div>

                {p.featured && (
                  <span className="absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-lg bg-sky-500/90 px-2 py-0.5 text-[10px] font-semibold text-white shadow-md backdrop-blur">
                    <Star className="h-2.5 w-2.5 fill-current text-white" /> Demo
                  </span>
                )}

                {p.category !== 'mobile' && (
                  <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2">
                    <span className="rounded-md bg-black/70 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-300 backdrop-blur-md border border-white/10">
                      {p.deliverableType}
                    </span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-mono font-medium text-emerald-300 backdrop-blur-md border border-emerald-500/40">
                      {p.metric}
                    </span>
                  </div>
                )}
              </div>

              {p.category === 'mobile' && (
                <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                  <span className="rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-zinc-400 border border-white/10">
                    {p.deliverableType}
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono font-medium text-emerald-300 border border-emerald-500/30">
                    {p.metric}
                  </span>
                </div>
              )}

              <div className="mt-3.5 px-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-white transition-colors group-hover:text-sky-400">
                    {p.title}
                  </h3>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-zinc-400 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors"
                      title={t.projects.liveSite}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{p.description}</p>
              </div>
            </div>

            <div className="mt-3.5 border-t border-white/5 pt-3 px-1 flex flex-wrap gap-1.5">
              {p.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-mono text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
