import { create } from 'zustand';
import { WindowState, AppId, ViewMode } from '@/types/window';
import { v4 as uuid } from 'uuid';

export const APP_TITLES: Record<AppId, string> = {
  about: 'Proof & Story — Ammar Alaa',
  projects: 'Selected Work',
  'project-detail': 'Case Study',
  services: 'Services & Capabilities',
  skills: 'ammar@os — Terminal',
  resume: 'Resume.pdf',
  contact: 'New Message',
};

interface DesktopStore {
  windows: WindowState[];
  focusedWindowId: string | null;
  zCounter: number;
  viewMode: ViewMode;
  spotlightOpen: boolean;
  soundEnabled: boolean;

  setViewMode: (mode: ViewMode) => void;
  toggleViewMode: () => void;
  setSpotlightOpen: (open: boolean) => void;
  toggleSound: () => void;

  openWindow: (appId: AppId, meta?: Record<string, unknown>) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updatePosition: (id: string, pos: { x: number; y: number }) => void;
  updateSize: (id: string, size: { width: number; height: number }) => void;
}

const DEFAULT_SIZES: Record<AppId, { width: number; height: number }> = {
  about: { width: 760, height: 560 },
  projects: { width: 920, height: 620 },
  'project-detail': { width: 920, height: 660 },
  services: { width: 880, height: 600 },
  skills: { width: 680, height: 500 },
  resume: { width: 800, height: 680 },
  contact: { width: 640, height: 540 },
};

function clampInitialPosition(size: { width: number; height: number }, offset: number) {
  if (typeof window === 'undefined') {
    return { x: 140 + offset, y: 64 + offset };
  }
  const maxX = Math.max(24, window.innerWidth - size.width - 24);
  const maxY = Math.max(48, window.innerHeight - size.height - 84);
  return {
    x: Math.min(Math.max(24, 140 + offset), maxX),
    y: Math.min(Math.max(48, 64 + offset), maxY),
  };
}

function clampSize(size: { width: number; height: number }) {
  if (typeof window === 'undefined') return size;
  return {
    width: Math.min(size.width, Math.max(360, window.innerWidth - 48)),
    height: Math.min(size.height, Math.max(320, window.innerHeight - 120)),
  };
}

export const useDesktopStore = create<DesktopStore>((set, get) => ({
  windows: [],
  focusedWindowId: null,
  zCounter: 10,
  viewMode: 'os',
  spotlightOpen: false,
  soundEnabled: false,

  setViewMode: (viewMode) => set({ viewMode }),
  toggleViewMode: () => set((s) => ({ viewMode: s.viewMode === 'os' ? 'reader' : 'os' })),
  setSpotlightOpen: (spotlightOpen) => set({ spotlightOpen }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

  openWindow: (appId, meta) => {
    const projectId = typeof meta?.projectId === 'string' ? meta.projectId : undefined;
    const existing = get().windows.find((w) => {
      if (w.appId !== appId) return false;
      if (!meta) return true;
      return projectId ? w.meta?.projectId === projectId : false;
    });

    if (existing) {
      get().focusWindow(existing.id);
      if (existing.isMinimized) get().restoreWindow(existing.id);
      return;
    }

    const z = get().zCounter + 1;
    const id = uuid();
    const offset = (get().windows.length % 6) * 26;
    const size = clampSize(DEFAULT_SIZES[appId]);
    const position = clampInitialPosition(size, offset);
    const customTitle =
      typeof meta?.title === 'string'
        ? meta.title
        : typeof (meta?.project as { shortTitle?: string } | undefined)?.shortTitle === 'string'
          ? `${(meta?.project as { shortTitle: string }).shortTitle} — Case Study`
          : APP_TITLES[appId];

    const newWindow: WindowState = {
      id,
      appId,
      title: customTitle,
      isMinimized: false,
      isMaximized: false,
      zIndex: z,
      position,
      size,
      meta,
    };

    set((s) => ({
      windows: [...s.windows, newWindow],
      focusedWindowId: id,
      zCounter: z,
      viewMode: 'os',
    }));
  },

  closeWindow: (id) =>
    set((s) => {
      const remaining = s.windows.filter((w) => w.id !== id);
      const nextFocus =
        s.focusedWindowId === id
          ? remaining.filter((w) => !w.isMinimized).sort((a, b) => b.zIndex - a.zIndex)[0]?.id ?? null
          : s.focusedWindowId;
      return { windows: remaining, focusedWindowId: nextFocus };
    }),

  minimizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, isMinimized: true } : w)),
      focusedWindowId: s.focusedWindowId === id ? null : s.focusedWindowId,
    })),

  restoreWindow: (id) => {
    const z = get().zCounter + 1;
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, isMinimized: false, zIndex: z } : w)),
      focusedWindowId: id,
      zCounter: z,
    }));
  },

  maximizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w)),
    })),

  focusWindow: (id) => {
    const z = get().zCounter + 1;
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, zIndex: z } : w)),
      focusedWindowId: id,
      zCounter: z,
    }));
  },

  updatePosition: (id, pos) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, position: pos } : w)),
    })),

  updateSize: (id, size) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, size } : w)),
    })),
}));
