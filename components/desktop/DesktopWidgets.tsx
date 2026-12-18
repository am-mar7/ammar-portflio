'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageSquare,
  Search,
  Sparkles,
  Terminal,
  Box,
} from 'lucide-react';
import { featuredProjects } from '@/lib/data/projects';
import { useDesktopStore } from '@/stores/desktopStore';
import { playUiTick } from '@/lib/utils/sound';
import { cn } from '@/lib/utils';

export default function DesktopWidgets() {
  const { openWindow, setSpotlightOpen, toggleViewMode, soundEnabled } = useDesktopStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featuredProjects.length);
    }, 5000);
    return () => clearInterval(id);
  }, [paused]);

  const current = featuredProjects[activeIdx] ?? featuredProjects[0];

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex items-center px-6 sm:px-10 lg:px-14 pt-12 pb-24">
      <div className="pointer-events-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Editorial Identity & Action HUD */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for Q4 Product Builds & Contracts
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-tight text-white leading-[1.04]">
              Ammar Alaa
              <span className="block text-white/65 font-normal text-2xl sm:text-3xl mt-1.5 font-sans">
                Product Engineer &amp; Software Architect
              </span>
            </h1>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-300/90">
              I engineer high-converting e-commerce storefronts, cross-platform mobile apps, customizable SaaS dashboards, and 3D WebGL medical systems—shipped fast with zero bloat.
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                playUiTick(soundEnabled, 'open');
                openWindow('projects');
              }}
              className="group inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:bg-sky-400 hover:-translate-y-0.5 active:scale-95"
            >
              <Layers className="h-4 w-4" />
              Explore Selected Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                playUiTick(soundEnabled, 'open');
                openWindow('contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/15 hover:border-white/25 active:scale-95"
            >
              <MessageSquare className="h-4 w-4 text-emerald-400" />
              Start a Project
            </button>

            <button
              type="button"
              onClick={() => {
                playUiTick(soundEnabled, 'soft');
                setSpotlightOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-900/70 px-3.5 py-3 font-mono text-xs text-zinc-300 backdrop-blur-md transition-colors hover:border-white/20 hover:text-white"
            >
              <Search className="h-3.5 w-3.5 text-sky-400" />
              <span>⌘K Quick Jump</span>
            </button>
          </div>

          {/* Quick Proof Strip */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-zinc-400 font-mono">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-sky-400" /> 5,000+ Monthly Shoppers (Activo)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Box className="h-3.5 w-3.5 text-emerald-400" /> VTK.js 3D CBCT Viewports
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Terminal className="h-3.5 w-3.5 text-indigo-400" /> A2SV · Codeforces
            </span>
          </div>
        </div>

        {/* Right: Featured Ship Spotlight Widget */}
        <div
          className="lg:col-span-5"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="rounded-2xl border border-white/15 bg-zinc-950/75 p-4 backdrop-blur-2xl shadow-2xl shadow-black/60">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Featured Ship · {activeIdx + 1}/{featuredProjects.length}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous featured project"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length)
                  }
                  className="rounded-lg border border-white/10 bg-white/5 p-1 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next featured project"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % featuredProjects.length)}
                  className="rounded-lg border border-white/10 bg-white/5 p-1 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {current && (
              <div
                onClick={() => {
                  playUiTick(soundEnabled, 'open');
                  openWindow('project-detail', { projectId: current.id, project: current });
                }}
                className="group cursor-pointer space-y-3"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                  {current.category === 'mobile' && current.screenshots.length > 0 ? (
                    <div className="flex h-full w-full items-center justify-center gap-3 bg-linear-to-br from-zinc-900 via-zinc-950 to-zinc-900 px-6 py-3">
                      {current.screenshots.slice(0, 2).map((src, idx) => (
                        <div
                          key={src}
                          className={cn(
                            'relative h-full aspect-[393/852] overflow-hidden rounded-[14px] border border-white/20 bg-black shadow-xl transition-transform duration-500',
                            idx === 0 ? '-rotate-2 group-hover:rotate-0' : 'rotate-2 group-hover:rotate-0'
                          )}
                        >
                          <Image
                            src={src}
                            alt={current.title}
                            fill
                            className="object-contain"
                            sizes="160px"
                          />
                        </div>
                      ))}
                    </div>
                  ) : current.screenshots?.[0] ? (
                    <Image
                      src={current.screenshots[0]}
                      alt={current.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 420px"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-linear-to-br from-cyan-950 via-zinc-900 to-indigo-950 p-4 text-center">
                      <Box className="h-9 w-9 text-cyan-400 mb-2" />
                      <span className="font-mono text-xs text-cyan-200">
                        Interactive 3D CBCT Viewport Demo Inside
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-linear-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="rounded-md bg-black/75 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-emerald-500/30">
                      {current.metric}
                    </span>
                    <span className="rounded-md bg-sky-500/90 px-2 py-0.5 text-[10px] font-semibold text-white">
                      Interactive Demo →
                    </span>
                  </div>
                </div>

                <div>
                  <h2 className="text-sm font-semibold text-white group-hover:text-sky-400 transition-colors">
                    {current.title}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {current.description}
                  </p>
                </div>
              </div>
            )}

            {/* Carousel Dots + Reader Link */}
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5">
                {featuredProjects.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Show ${p.shortTitle}`}
                    onClick={() => setActiveIdx(i)}
                    className={cn(
                      'h-1.5 rounded-full transition-all',
                      i === activeIdx ? 'w-5 bg-sky-400' : 'w-1.5 bg-white/25 hover:bg-white/50'
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={toggleViewMode}
                className="font-mono text-[11px] text-zinc-400 hover:text-sky-300 transition-colors"
              >
                Prefer scrolling? Reader View →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
