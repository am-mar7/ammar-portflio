'use client';

import { Mail, MapPin, Code2, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: 'https://github.com/am-mar7', label: 'GitHub', Icon: Github },
  { href: 'https://www.linkedin.com/in/ammar-alaa-am77/', label: 'LinkedIn', Icon: LinkedIn },
  { href: 'https://codeforces.com/profile/ammaralaa470', label: 'Codeforces', Icon: Code2 },
  { href: 'mailto:hello@ammar.dev', label: 'Email', Icon: Mail },
];

export function LinkedIn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export function Github({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943a1.8 1.8 0 0 1 .513 1.397c0 1.01-.009 1.824-.009 2.072 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export default function AboutApp() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your portfolio and wanted to get in touch.'
  )}`;

  return (
    <div dir={t.dir} className={cn('h-full overflow-y-auto bg-zinc-950 p-6 sm:p-8 text-white', locale === 'ar' && 'font-arabic')}>
      {/* Profile Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-b border-white/10 pb-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-sky-500 to-indigo-600 text-2xl font-bold text-white shadow-xl shadow-sky-500/20 ring-1 ring-white/20">
          A
        </div>
        <div className="flex-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 mb-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> {t.available}
          </div>
          <h1 className={cn('text-2xl font-bold tracking-tight text-white', locale === 'en' && 'font-display')}>
            {t.about.heading}
          </h1>
          <p className="text-sm text-zinc-300 font-medium">{t.about.sub}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-400" /> {t.about.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> {t.about.specialty}
            </span>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-green-600 hover:bg-green-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-green-600/20 transition-all hover:scale-105 shrink-0"
        >
          {t.about.whatsappCta}
        </a>
      </div>

      {/* Shipped Highlights */}
      <section className="mt-6">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
          {t.about.trackHeading}
        </h2>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {t.about.highlights.map((h) => (
            <div key={h.title} className="rounded-xl border border-white/10 bg-zinc-900/60 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Zap className="h-4 w-4 text-emerald-400 shrink-0" /> {h.title}
              </div>
              <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Foundation */}
      <section className="mt-6 rounded-2xl border border-white/10 bg-zinc-900/40 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
          {t.about.foundationHeading}
        </h3>
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-zinc-300">
          {t.about.foundations.map((f) => (
            <div key={f.title}>
              <strong className="text-white block mb-1">{f.title}</strong>
              <p className="text-zinc-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Working Standards */}
      <section className="mt-5 rounded-2xl border border-white/10 bg-zinc-900/40 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400 font-mono">
          {t.about.rulesHeading}
        </h3>
        <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-300">
          {t.about.invariants.map((inv) => (
            <li key={inv.num} className="flex items-start gap-2">
              <span className="font-bold text-sky-400 font-mono">{inv.num}</span>
              <span>
                <strong>{inv.title}:</strong> {inv.desc}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Social Links */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <div className="flex flex-wrap gap-2">
          {LINKS.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => openWindow('services')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
        >
          {t.about.exploreServices} <ArrowRight className={cn('h-3.5 w-3.5', locale === 'ar' && 'rotate-180')} />
        </button>
      </div>
    </div>
  );
}
