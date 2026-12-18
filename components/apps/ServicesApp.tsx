'use client';

import { ShoppingBag, Smartphone, Layout, BarChart3, ArrowRight, CheckCircle2, Clock, Zap } from 'lucide-react';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { cn } from '@/lib/utils';

const ICONS = [ShoppingBag, Smartphone, Layout, BarChart3];

export default function ServicesApp() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your services and would like to discuss a project.'
  )}`;

  return (
    <div dir={t.dir} className={cn('h-full overflow-y-auto bg-zinc-950 p-6 sm:p-8 text-white', locale === 'ar' && 'font-arabic')}>
      <header className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-400">
            <Zap className="h-3.5 w-3.5" /> {t.services.badge}
          </div>
          <h1 className={cn('mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white', locale === 'en' && 'font-display')}>
            {t.services.heading}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">{t.services.sub}</p>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-500 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:scale-105 shrink-0"
        >
          {t.services.bookCall} <ArrowRight className={cn('h-4 w-4', locale === 'ar' && 'rotate-180')} />
        </a>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        {t.services.items.map((s, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={s.title}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-900/70 p-5 backdrop-blur-md transition-all hover:border-white/20 hover:bg-zinc-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sky-400">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                    {s.badge}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-white">{s.title}</h3>
                <p className="text-xs text-sky-400 font-mono mt-0.5">{s.tag}</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{s.desc}</p>

                <div className="mt-3.5 space-y-1.5 border-t border-white/5 pt-3">
                  {s.deliverables.map((d) => (
                    <div key={d} className="flex items-center gap-2 text-xs text-zinc-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t border-white/10 pt-3 flex items-center justify-between text-xs">
                <span className="text-zinc-300 font-mono text-[11px]">{s.proof}</span>
                <span className="inline-flex items-center gap-1 text-zinc-400 shrink-0">
                  <Clock className="h-3.5 w-3.5 text-zinc-500" /> {s.timeline}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold text-white">{t.services.customTitle}</h4>
          <p className="text-xs text-zinc-400 mt-0.5">{t.services.customSub}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openWindow('contact')}
            className="rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors"
          >
            {t.services.sendMsg}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-green-600 hover:bg-green-500 px-4 py-2 text-xs font-semibold text-white transition-all shadow-md shadow-green-600/20"
          >
            {t.services.whatsappDm}
          </a>
        </div>
      </div>
    </div>
  );
}
