'use client';

import { useState } from 'react';
import Image from 'next/image';
import { WindowState } from '@/types/window';
import { getProjectAccent, localizeProject } from '@/lib/data/projects';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { cn } from '@/lib/utils';
import { ExternalLink, Code, Play, ImageIcon } from 'lucide-react';
import { Project } from '@/types/project';
import ProjectSandbox from '@/components/sandboxes/ProjectSandbox';

interface Props {
  window: WindowState;
}

export default function ProjectDetailApp({ window: win }: Props) {
  const rawProject = win.meta?.project as Project | undefined;
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];
  const [tab, setTab] = useState<'demo' | 'preview'>(rawProject?.sandboxType ? 'demo' : 'preview');

  if (!rawProject) {
    return (
      <div className="flex h-full items-center justify-center bg-zinc-950 text-sm text-white/40 font-mono">
        No project selected.
      </div>
    );
  }

  const project = localizeProject(rawProject, locale);

  return (
    <div
      dir={t.dir}
      className={cn(
        'h-full overflow-y-auto bg-zinc-950 text-white selection:bg-sky-500 selection:text-white',
        locale === 'ar' && 'font-arabic'
      )}
    >
      <div className="p-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                {project.deliverableType}
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                {project.metric}
              </span>
            </div>
            <h1 className={cn('text-2xl font-bold tracking-tight text-white', locale === 'en' && 'font-display')}>
              {project.title}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">{project.description}</p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10"
              >
                <Code className="h-3.5 w-3.5" /> {t.projects.code}
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-400"
              >
                <ExternalLink className="h-3.5 w-3.5" /> {t.projects.liveSite}
              </a>
            )}
          </div>
        </div>

        {/* Toggle between Interactive Sandbox & Screenshot */}
        {project.sandboxType && project.screenshots.length > 0 && (
          <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900 p-1">
            <button
              type="button"
              onClick={() => setTab('demo')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                tab === 'demo' ? 'bg-sky-500 text-white shadow' : 'text-zinc-400 hover:text-white'
              )}
            >
              <Play className="h-3.5 w-3.5" /> {t.projects.demo}
            </button>
            <button
              type="button"
              onClick={() => setTab('preview')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
                tab === 'preview' ? 'bg-sky-500 text-white shadow' : 'text-zinc-400 hover:text-white'
              )}
            >
              <ImageIcon className="h-3.5 w-3.5" /> {t.projects.screenshot}
            </button>
          </div>
        )}

        {/* Sandbox or Screenshot Hero */}
        {tab === 'demo' && project.sandboxType ? (
          <ProjectSandbox type={project.sandboxType} />
        ) : project.category === 'mobile' && project.screenshots.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
            {project.screenshots.map((src, idx) => (
              <div
                key={src}
                className="relative h-[400px] aspect-[393/852] overflow-hidden rounded-[26px] border-4 border-zinc-800 bg-black shadow-2xl ring-1 ring-white/15"
              >
                <Image
                  src={src}
                  alt={`${project.title} screen ${idx + 1}`}
                  fill
                  className="object-contain"
                  sizes="220px"
                  priority={idx === 0}
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className={cn(
              'relative aspect-[21/9] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br shadow-inner',
              getProjectAccent(project.id)
            )}
          >
            {project.screenshots?.[0] ? (
              <>
                <Image
                  src={project.screenshots[0]}
                  alt=""
                  fill
                  aria-hidden
                  className="scale-110 object-cover opacity-50 blur-2xl saturate-150"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-zinc-950/30" />
                <Image
                  src={project.screenshots[0]}
                  alt={project.title}
                  fill
                  className="object-contain p-4"
                  sizes="100vw"
                  priority
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-4xl font-bold tracking-tight">
                {project.shortTitle}
              </div>
            )}
          </div>
        )}

        {/* Concise Overview & Stack */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
          <div className="md:col-span-2 space-y-4">
            <section>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                {t.projects.overview}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{project.longDescription}</p>
            </section>

            {project.architectureNotes && (
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.projects.architecture}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{project.architectureNotes}</p>
              </section>
            )}

            {project.challenges && (
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.projects.challenge}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{project.challenges}</p>
              </section>
            )}
          </div>

          <div className="space-y-4 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 h-fit">
            {project.role && (
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {t.projects.roleLabel}
                </div>
                <div className="mt-0.5 text-xs font-medium text-white">{project.role}</div>
              </div>
            )}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                {t.projects.stackLabel}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
