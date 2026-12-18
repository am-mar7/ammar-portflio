'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Layers,
  Sparkles,
  ShieldCheck,
  Terminal,
  FileText,
  Mail,
  BookOpen,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { useDesktopStore } from '@/stores/desktopStore';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { projects, localizeProject } from '@/lib/data/projects';
import { playUiTick } from '@/lib/utils/sound';

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  group: 'Projects' | 'Apps' | 'Quick Actions';
  keywords: string;
  icon: typeof Search;
  action: () => void;
}

export default function CommandPalette() {
  const {
    spotlightOpen,
    setSpotlightOpen,
    openWindow,
    toggleViewMode,
    viewMode,
    soundEnabled,
  } = useDesktopStore();
  const locale = useLocaleStore((s) => s.locale);
  const copy = COPY[locale];

  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen(!spotlightOpen);
      } else if (e.key === 'Escape' && spotlightOpen) {
        setSpotlightOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spotlightOpen, setSpotlightOpen]);

  const items: PaletteItem[] = useMemo(() => {
    const projectItems: PaletteItem[] = projects.map((raw) => {
      const p = localizeProject(raw, locale);
      return {
        id: `proj-${p.id}`,
        title: p.title,
        subtitle: `${p.deliverableType} · ${p.metric}`,
        group: 'Projects',
        keywords: `${p.title} ${p.technologies.join(' ')} ${p.category} ${p.description}`.toLowerCase(),
        icon: Layers,
        action: () => {
          openWindow('project-detail', { projectId: p.id, project: raw });
          setSpotlightOpen(false);
        },
      };
    });

    const appItems: PaletteItem[] = [
      {
        id: 'app-projects',
        title: 'Selected Commercial Work',
        subtitle: 'Browse all shipped systems & interactive demos',
        group: 'Apps',
        keywords: 'work projects portfolio apps',
        icon: Layers,
        action: () => {
          openWindow('projects');
          setSpotlightOpen(false);
        },
      },
      {
        id: 'app-services',
        title: 'Services & Deliverables',
        subtitle: 'E-Commerce, Mobile Apps, B2B Landing UI, SaaS',
        group: 'Apps',
        keywords: 'services freelance hire pricing timeline',
        icon: Sparkles,
        action: () => {
          openWindow('services');
          setSpotlightOpen(false);
        },
      },
      {
        id: 'app-about',
        title: 'Proof & Story',
        subtitle: 'Track record, 3D Diagnotix & A2SV background',
        group: 'Apps',
        keywords: 'about bio proof story background a2sv',
        icon: ShieldCheck,
        action: () => {
          openWindow('about');
          setSpotlightOpen(false);
        },
      },
      {
        id: 'app-skills',
        title: 'Skills Terminal (ammar.sh)',
        subtitle: 'Interactive CLI for stack & quick commands',
        group: 'Apps',
        keywords: 'terminal cli skills stack tech',
        icon: Terminal,
        action: () => {
          openWindow('skills');
          setSpotlightOpen(false);
        },
      },
      {
        id: 'app-resume',
        title: 'Resume.pdf',
        subtitle: 'Preview or download Ammar Alaa CV',
        group: 'Apps',
        keywords: 'resume cv pdf download',
        icon: FileText,
        action: () => {
          openWindow('resume');
          setSpotlightOpen(false);
        },
      },
      {
        id: 'app-contact',
        title: 'Send Direct Message',
        subtitle: 'Start a project inquiry or message Ammar',
        group: 'Apps',
        keywords: 'contact email message hire',
        icon: Mail,
        action: () => {
          openWindow('contact');
          setSpotlightOpen(false);
        },
      },
    ];

    const quickActions: PaletteItem[] = [
      {
        id: 'action-mode',
        title: viewMode === 'os' ? 'Switch to Clean Reader View' : 'Switch to Interactive AmmarOS',
        subtitle: 'Toggle between desktop windows and 1-page editorial scroll',
        group: 'Quick Actions',
        keywords: 'reader scroll view mode os switch',
        icon: BookOpen,
        action: () => {
          toggleViewMode();
          setSpotlightOpen(false);
        },
      },
      {
        id: 'action-email',
        title: copiedEmail ? 'Copied hello@ammar.dev!' : 'Copy Email (hello@ammar.dev)',
        subtitle: 'Copy direct email address to clipboard',
        group: 'Quick Actions',
        keywords: 'copy email mailto hello@ammar.dev',
        icon: copiedEmail ? Check : Copy,
        action: () => {
          void navigator.clipboard?.writeText('hello@ammar.dev');
          setCopiedEmail(true);
          setTimeout(() => setCopiedEmail(false), 1800);
        },
      },
      {
        id: 'action-whatsapp',
        title: 'Open Instant WhatsApp DM',
        subtitle: 'Chat directly on WhatsApp',
        group: 'Quick Actions',
        keywords: 'whatsapp chat dm',
        icon: ExternalLink,
        action: () => {
          const num = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
          window.open(
            `https://wa.me/${num}?text=${encodeURIComponent('Hi Ammar, I checked your portfolio and would like to discuss a project.')}`,
            '_blank',
            'noopener,noreferrer'
          );
          setSpotlightOpen(false);
        },
      },
    ];

    return [...projectItems, ...appItems, ...quickActions];
  }, [openWindow, setSpotlightOpen, toggleViewMode, viewMode, copiedEmail, locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  if (!spotlightOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9990] flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
      onClick={() => setSpotlightOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-zinc-950/95 shadow-2xl shadow-black/80 backdrop-blur-2xl"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-sky-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
          />
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
            ESC
          </kbd>
        </div>

        <div className="max-h-96 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-zinc-500 font-mono">
              No matching commands or projects found.
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playUiTick(soundEnabled, 'open');
                    item.action();
                  }}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/10"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sky-400 group-hover:border-sky-400/40">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-white">{item.title}</div>
                      <div className="truncate text-[11px] text-zinc-400">{item.subtitle}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500">
                      {item.group}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-white" />
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
