'use client';

import * as React from 'react';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { AppId } from '@/types/window';
import { featuredProjects, localizeProject } from '@/lib/data/projects';
import { cn } from '@/lib/utils';
import { Layers, Sparkles, ShieldCheck, Terminal, FileText, Mail, ArrowRight, BookOpen, LucideIcon } from 'lucide-react';
import { WhatsappIcon } from '@/components/WhatsappIcon';

export default function MobileHome() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const toggleViewMode = useDesktopStore((s) => s.toggleViewMode);
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];
  const [featuredIdx, setFeaturedIdx] = React.useState(0);

  const GRID_APPS: { appId: AppId; label: string; Icon: LucideIcon; accent: string }[] = [
    { appId: 'projects', label: t.nav.work, Icon: Layers, accent: 'from-sky-500/30 to-blue-600/30' },
    { appId: 'services', label: t.nav.services, Icon: Sparkles, accent: 'from-amber-500/30 to-orange-600/30' },
    { appId: 'about', label: t.nav.story, Icon: ShieldCheck, accent: 'from-indigo-500/30 to-purple-600/30' },
    { appId: 'skills', label: t.nav.skills, Icon: Terminal, accent: 'from-emerald-500/30 to-teal-600/30' },
    { appId: 'resume', label: t.nav.resume, Icon: FileText, accent: 'from-rose-500/30 to-pink-600/30' },
    { appId: 'contact', label: t.nav.contact, Icon: Mail, accent: 'from-cyan-500/30 to-sky-600/30' },
  ];

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your portfolio on mobile and would like to discuss a project.'
  )}`;

  const rawSpotlight = featuredProjects[featuredIdx] ?? featuredProjects[0];
  const spotlight = rawSpotlight ? localizeProject(rawSpotlight, locale) : undefined;

  return (
    <div
      dir={t.dir}
      className={cn(
        'flex h-full w-full flex-col justify-between overflow-y-auto px-5 pt-14 pb-28',
        locale === 'ar' && 'font-arabic'
      )}
    >
      <div className="space-y-5">
        {/* Identity Header */}
        <div className="space-y-1.5 text-white">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {t.available}
          </div>
          <h1 className={cn('text-3xl font-semibold tracking-tight', locale === 'en' && 'font-display')}>
            {t.name}
          </h1>
          <p className="text-xs leading-relaxed text-zinc-300">{t.heroTagline}</p>
        </div>

        {/* Interactive Featured Work Card */}
        {spotlight && (
          <div className="rounded-2xl border border-white/15 bg-zinc-950/75 p-4 backdrop-blur-xl shadow-xl">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 mb-2">
              <span>{t.featuredLabel}</span>
              <div className="flex gap-1.5">
                {featuredProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={p.shortTitle}
                    onClick={() => setFeaturedIdx(idx)}
                    className={cn(
                      'h-1.5 rounded-full transition-all',
                      idx === featuredIdx ? 'w-4 bg-sky-400' : 'w-1.5 bg-white/25'
                    )}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => openWindow('project-detail', { projectId: spotlight.id, project: rawSpotlight })}
              className={cn('w-full', locale === 'ar' ? 'text-right' : 'text-left')}
            >
              <div className="text-sm font-semibold text-white">{spotlight.title}</div>
              <p className="mt-1 line-clamp-2 text-xs text-zinc-400">{spotlight.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
                  {spotlight.metric}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400">
                  {t.openDemo} <ArrowRight className={cn('h-3.5 w-3.5', locale === 'ar' && 'rotate-180')} />
                </span>
              </div>
            </button>
          </div>
        )}

        {/* App Grid */}
        <div className="grid grid-cols-4 gap-3">
          {GRID_APPS.map(({ appId, label, Icon, accent }) => (
            <button
              key={appId}
              type="button"
              onClick={() => openWindow(appId)}
              className="flex flex-col items-center gap-1.5 active:opacity-75"
            >
              <span
                className={cn(
                  'flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br shadow-lg ring-1 ring-white/20 backdrop-blur-xl transition-transform active:scale-90',
                  accent
                )}
              >
                <Icon className="h-6 w-6 text-white" strokeWidth={1.8} />
              </span>
              <span className="line-clamp-1 text-[11px] font-medium text-white drop-shadow-md">
                {label}
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={toggleViewMode}
            className="flex flex-col items-center gap-1.5 active:opacity-75"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-sky-400/30 to-indigo-500/30 shadow-lg ring-1 ring-white/20 backdrop-blur-xl transition-transform active:scale-90">
              <BookOpen className="h-6 w-6 text-white" strokeWidth={1.8} />
            </span>
            <span className="line-clamp-1 text-[11px] font-medium text-white drop-shadow-md">
              {t.readerView}
            </span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 active:opacity-75"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500/30 to-green-600/30 text-emerald-400 shadow-lg ring-1 ring-emerald-500/30 backdrop-blur-xl transition-transform active:scale-90">
              <WhatsappIcon className="h-6 w-6" />
            </span>
            <span className="line-clamp-1 text-[11px] font-medium text-white drop-shadow-md">
              {t.nav.whatsapp}
            </span>
          </a>
        </div>
      </div>

      {/* Bottom dock */}
      <div className="pointer-events-auto fixed inset-x-5 bottom-5 flex items-center justify-around rounded-[26px] border border-white/15 bg-zinc-950/80 px-4 py-2.5 backdrop-blur-2xl shadow-2xl shadow-black/70">
        {GRID_APPS.slice(0, 3).map(({ appId, Icon }) => (
          <button
            key={appId}
            type="button"
            onClick={() => openWindow(appId)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white active:scale-90 transition-transform"
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />
          </button>
        ))}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30 active:scale-90 transition-transform"
        >
          <WhatsappIcon className="h-5 w-5" />
        </a>
      </div>
    </div>
  );
}
