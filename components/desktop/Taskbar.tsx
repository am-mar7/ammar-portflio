'use client';

import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { AppId } from '@/types/window';
import { cn } from '@/lib/utils';
import { Layers, Sparkles, ShieldCheck, Terminal, FileText, Mail, Search, LucideIcon } from 'lucide-react';
import { WhatsappIcon } from '@/components/WhatsappIcon';
import { playUiTick } from '@/lib/utils/sound';

const DOCK_APPS: AppId[] = ['projects', 'services', 'about', 'skills', 'resume', 'contact'];

export default function Taskbar() {
  const {
    windows,
    openWindow,
    focusWindow,
    minimizeWindow,
    restoreWindow,
    focusedWindowId,
    setSpotlightOpen,
    soundEnabled,
  } = useDesktopStore();
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];

  const APP_META: Record<string, { label: string; Icon: LucideIcon }> = {
    projects: { label: t.nav.work, Icon: Layers },
    services: { label: t.nav.services, Icon: Sparkles },
    about: { label: t.nav.story, Icon: ShieldCheck },
    skills: { label: t.nav.skills, Icon: Terminal },
    resume: { label: t.nav.resume, Icon: FileText },
    contact: { label: t.nav.contact, Icon: Mail },
  };

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your portfolio and would like to discuss a project.'
  )}`;

  return (
    <div
      id="taskbar"
      className="pointer-events-auto fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-end gap-2 rounded-2xl border border-white/15 bg-zinc-950/80 px-3 py-2 backdrop-blur-2xl shadow-2xl shadow-black/70"
    >
      {DOCK_APPS.map((appId) => {
        const meta = APP_META[appId];
        const openInstance = windows.find((w) => w.appId === appId);
        const isFocused = openInstance?.id === focusedWindowId && !openInstance?.isMinimized;
        const Icon = meta.Icon;

        return (
          <button
            key={appId}
            type="button"
            title={meta.label}
            onClick={() => {
              playUiTick(soundEnabled, 'open');
              if (!openInstance) return openWindow(appId);
              if (openInstance.isMinimized) return restoreWindow(openInstance.id);
              if (isFocused) return minimizeWindow(openInstance.id);
              focusWindow(openInstance.id);
            }}
            className={cn(
              'group relative flex h-11 w-11 items-center justify-center rounded-xl text-white/90 transition-all duration-200',
              'hover:scale-110 hover:-translate-y-1',
              'bg-white/10 ring-1 ring-white/15 hover:bg-white/15',
              isFocused && 'bg-sky-500/20 ring-sky-400/60 text-sky-300'
            )}
          >
            <Icon className="h-5 w-5" strokeWidth={1.8} />

            <span className="pointer-events-none absolute -top-10 rounded-lg border border-white/15 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
              {meta.label}
            </span>

            {openInstance ? (
              <span
                className={cn(
                  'absolute -bottom-1 h-1 w-1 rounded-full transition-colors',
                  isFocused ? 'bg-sky-400' : 'bg-white/60'
                )}
              />
            ) : null}
          </button>
        );
      })}

      <div className="mx-0.5 h-8 w-px self-center bg-white/10" />

      <button
        type="button"
        title="Spotlight (⌘K)"
        onClick={() => {
          playUiTick(soundEnabled, 'soft');
          setSpotlightOpen(true);
        }}
        className="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/15 transition-all duration-200 hover:scale-110 hover:-translate-y-1 hover:bg-white/15"
      >
        <Search className="h-5 w-5" strokeWidth={1.8} />
        <span className="pointer-events-none absolute -top-10 rounded-lg border border-white/15 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
          ⌘K
        </span>
      </button>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        title={t.nav.whatsapp}
        className="group relative flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30 transition-all duration-200 hover:scale-110 hover:-translate-y-1 hover:bg-emerald-500/30"
      >
        <WhatsappIcon className="h-5 w-5" />
        <span className="pointer-events-none absolute -top-10 rounded-lg border border-white/15 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-opacity group-hover:opacity-100 whitespace-nowrap">
          {t.nav.whatsapp}
        </span>
      </a>
    </div>
  );
}
