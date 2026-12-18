'use client';

import { GitCommitHorizontal, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/data/projects';
import { useDesktopStore } from '@/stores/desktopStore';
import { playUiTick } from '@/lib/utils/sound';

const TIMELINE_SLUGS = ['darb', 'polyvector', 'detox-lock', 'activo-store', '3d-diagnotix'];

export default function ShipTimeline() {
  const { openWindow, soundEnabled } = useDesktopStore();
  const items = TIMELINE_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/70 p-3.5 backdrop-blur-xl">
      <div className="mb-2.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <GitCommitHorizontal className="h-3.5 w-3.5" /> Live Ship Graph
        </span>
        <span>Click node to inspect</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {items.map((proj) => {
          if (!proj) return null;
          return (
            <button
              key={proj.id}
              type="button"
              data-cursor="Inspect"
              onClick={() => {
                playUiTick(soundEnabled, 'open');
                openWindow('project-detail', { projectId: proj.id, project: proj });
              }}
              className="group inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-500/15"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
              <span className="font-medium text-white">{proj.shortTitle || proj.title}</span>
              <ArrowUpRight className="h-3 w-3 text-zinc-500 group-hover:text-sky-300" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
