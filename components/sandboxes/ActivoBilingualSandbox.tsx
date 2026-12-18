'use client';

import { useState } from 'react';
import { Globe, ShoppingBag, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

type Lang = 'en' | 'ar';

const COPY = {
  en: {
    badge: 'NEW DROP · SUMMER EDIT',
    title: 'Linen Overshirt — Sand',
    price: '1,450 EGP',
    desc: 'Breathable Egyptian cotton-linen blend tailored for Cairo evenings.',
    sizes: ['S', 'M', 'L', 'XL'],
    cta: 'Order via WhatsApp',
    dir: 'ltr' as const,
  },
  ar: {
    badge: 'إصدار جديد · تشكيلة الصيف',
    title: 'قميص كتان أوفرسايز — رملي',
    price: '١,٤٥٠ ج.م',
    desc: 'خامة قطن مع كتان مصري فائق التهوية مصمم لأمسيات القاهرة.',
    sizes: ['S', 'M', 'L', 'XL'],
    cta: 'اطلب عبر واتساب',
    dir: 'rtl' as const,
  },
};

export default function ActivoBilingualSandbox() {
  const [lang, setLang] = useState<Lang>('en');
  const [size, setSize] = useState('M');
  const [ordered, setOrdered] = useState(false);

  const t = COPY[lang];

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            <Globe className="h-3 w-3" /> Live Bilingual RTL/LTR Switcher
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-white">
            Activo Storefront Typography &amp; Checkout Flow
          </h3>
        </div>

        <div className="inline-flex rounded-xl border border-white/10 bg-zinc-950 p-1">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={cn(
              'rounded-lg px-3 py-1 text-xs font-medium transition-colors',
              lang === 'en' ? 'bg-sky-500 text-white' : 'text-zinc-400 hover:text-white'
            )}
          >
            English (LTR)
          </button>
          <button
            type="button"
            onClick={() => setLang('ar')}
            className={cn(
              'rounded-lg px-3 py-1 text-xs font-medium transition-colors',
              lang === 'ar' ? 'bg-sky-500 text-white' : 'text-zinc-400 hover:text-white'
            )}
          >
            العربية (RTL)
          </button>
        </div>
      </div>

      {/* Storefront Preview Card */}
      <div
        dir={t.dir}
        className={cn(
          'rounded-xl border border-white/15 bg-zinc-950 p-5 transition-all',
          lang === 'ar' && 'font-arabic'
        )}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-block rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300 border border-amber-500/30">
              {t.badge}
            </span>
            <h4 className={cn('text-xl font-semibold text-white', lang === 'en' && 'font-display tracking-wide')}>
              {t.title}
            </h4>
            <p className="text-xs text-zinc-400">{t.desc}</p>

            <div className="flex items-center gap-2 pt-1">
              {t.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    setOrdered(false);
                  }}
                  className={cn(
                    'h-7 w-8 rounded-md border text-xs font-mono transition-colors',
                    size === s
                      ? 'border-white bg-white text-zinc-950 font-semibold'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:border-white/30'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end justify-between gap-3 shrink-0">
            <div className="text-xl font-bold text-white font-mono">{t.price}</div>
            <button
              type="button"
              onClick={() => setOrdered(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {t.cta}
            </button>
          </div>
        </div>

        {ordered && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span>
              {lang === 'en'
                ? `Prefilled WhatsApp cart ready: "${t.title}" (Size ${size}) — ${t.price}`
                : `رسالة واتساب جاهزة للطلب: "${t.title}" (مقاس ${size}) — ${t.price}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
