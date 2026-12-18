'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useDesktopStore } from '@/stores/desktopStore';
import { AppId } from '@/types/window';
import { getProjectBySlug } from '@/lib/data/projects';

const VALID_APPS: AppId[] = ['about', 'projects', 'services', 'skills', 'resume', 'contact'];

export function useUrlSync() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialized = useRef(false);

  const openWindow = useDesktopStore((s) => s.openWindow);
  const setViewMode = useDesktopStore((s) => s.setViewMode);
  const windows = useDesktopStore((s) => s.windows);
  const focusedWindowId = useDesktopStore((s) => s.focusedWindowId);
  const viewMode = useDesktopStore((s) => s.viewMode);

  // Hydrate initial state from URL once
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const mode = searchParams.get('mode');
    if (mode === 'reader') {
      setViewMode('reader');
      return;
    }

    const projectSlug = searchParams.get('project');
    if (projectSlug) {
      const proj = getProjectBySlug(projectSlug);
      if (proj) {
        openWindow('project-detail', { projectId: proj.id, project: proj });
        return;
      }
    }

    const appParam = searchParams.get('app') as AppId | null;
    if (appParam && VALID_APPS.includes(appParam)) {
      openWindow(appParam);
    }
  }, [searchParams, openWindow, setViewMode]);

  // Reflect focused window or reader mode back to URL without hard navigation
  useEffect(() => {
    if (!initialized.current) return;
    const params = new URLSearchParams();

    if (viewMode === 'reader') {
      params.set('mode', 'reader');
    } else {
      const focused = windows.find((w) => w.id === focusedWindowId && !w.isMinimized);
      if (focused) {
        if (focused.appId === 'project-detail') {
          const slug = (focused.meta?.project as { slug?: string } | undefined)?.slug;
          if (slug) params.set('project', slug);
        } else {
          params.set('app', focused.appId);
        }
      }
    }

    const nextQuery = params.toString();
    const targetUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.replace(targetUrl, { scroll: false });
  }, [viewMode, windows, focusedWindowId, pathname, router]);
}
