'use client';

import { useEffect, useState } from 'react';
import { Search, BookOpen, Monitor, Volume2, VolumeX, Layers, Sparkles, FileText, Languages } from 'lucide-react';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { playUiTick } from '@/lib/utils/sound';
import { cn } from '@/lib/utils';

export default function TopBar() {
  const { viewMode, toggleViewMode, setSpotlightOpen, openWindow, soundEnabled, toggleSound } =
    useDesktopStore();
  const { locale, toggleLocale } = useLocaleStore();
  const t = COPY[locale];

  const [cairoTime, setCairoTime] = useState('');

  useEffect(() => {
    const update = () => {
      setCairoTime(
        new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG' : 'en-US', {
          timeZone: 'Africa/Cairo',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date())
      );
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, [locale]);

  return (
    <header
      dir={t.dir}
      className="fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-between border-b border-white/10 bg-zinc-950/75 px-3 sm:px-4 text-xs text-white/85 backdrop-blur-2xl select-none"
    >
      {/* Left: Brand & Quick Nav */}
      <div className="flex items-center gap-1 sm:gap-3">
        <button
          type="button"
          onClick={() => {
            if (viewMode === 'reader') toggleViewMode();
          }}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 font-semibold tracking-tight text-white hover:bg-white/10 transition-colors"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            Ammar<span className="text-sky-400">OS</span>
          </span>
        </button>

        <nav className={cn('hidden md:flex items-center gap-0.5 text-[11px] text-white/70', locale === 'ar' && 'font-arabic')}>
          <button
            type="button"
            onClick={() => {
              playUiTick(soundEnabled, 'open');
              openWindow('projects');
            }}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Layers className="h-3 w-3 text-sky-400" /> {t.nav.work}
          </button>
          <button
            type="button"
            onClick={() => {
              playUiTick(soundEnabled, 'open');
              openWindow('services');
            }}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Sparkles className="h-3 w-3 text-amber-400" /> {t.nav.services}
          </button>
          <button
            type="button"
            onClick={() => {
              playUiTick(soundEnabled, 'open');
              openWindow('resume');
            }}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors"
          >
            <FileText className="h-3 w-3 text-emerald-400" /> {t.nav.resume}
          </button>
        </nav>
      </div>

      {/* Center: Spotlight trigger */}
      <button
        type="button"
        onClick={() => {
          playUiTick(soundEnabled, 'soft');
          setSpotlightOpen(true);
        }}
        className={cn(
          'hidden sm:flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/60 transition-all hover:border-white/20 hover:bg-white/10 hover:text-white',
          locale === 'ar' && 'font-arabic'
        )}
      >
        <Search className="h-3 w-3 text-sky-400" />
        <span>{t.searchPlaceholder}</span>
        <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-white/80">⌘K</kbd>
      </button>

      {/* Right: Language switch, Mode switch, sound, clock */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => {
            playUiTick(soundEnabled, 'soft');
            toggleLocale();
          }}
          title="Switch English / مصري"
          className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-white/90 hover:bg-white/15 transition-colors"
        >
          <Languages className="h-3 w-3 text-emerald-400" />
          <span className={locale === 'en' ? 'font-arabic' : 'font-mono'}>
            {locale === 'en' ? 'عربي' : 'EN'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            playUiTick(soundEnabled, 'soft');
            toggleViewMode();
          }}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-all',
            locale === 'ar' && 'font-arabic',
            viewMode === 'reader'
              ? 'border-sky-400/50 bg-sky-500/20 text-sky-300 hover:bg-sky-500/30'
              : 'border-white/15 bg-white/5 text-white/85 hover:bg-white/15'
          )}
        >
          {viewMode === 'os' ? (
            <>
              <BookOpen className="h-3 w-3 text-sky-400" />
              <span>{t.readerView}</span>
            </>
          ) : (
            <>
              <Monitor className="h-3 w-3 text-sky-400" />
              <span>{t.osMode}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={toggleSound}
          title={soundEnabled ? 'Mute UI sounds' : 'Enable subtle UI sounds'}
          className="hidden sm:inline-flex h-6 w-6 items-center justify-center rounded-md text-white/60 hover:bg-white/10 hover:text-white transition-colors"
        >
          {soundEnabled ? <Volume2 className="h-3.5 w-3.5 text-sky-400" /> : <VolumeX className="h-3.5 w-3.5" />}
        </button>

        <span className={cn('hidden lg:inline font-mono text-[11px] text-white/50', locale === 'ar' && 'font-arabic')}>
          {t.cairo} {cairoTime || 'GMT+2'}
        </span>
      </div>
    </header>
  );
}
