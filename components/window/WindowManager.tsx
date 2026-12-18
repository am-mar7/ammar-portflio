'use client';

import { ComponentType } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDesktopStore, APP_TITLES } from '@/stores/desktopStore';
import { AppId, WindowState } from '@/types/window';
import { useIsMobile } from '@/hooks/useMediaQuery';
import Window from './Window';
import ProjectsApp from '../apps/ProjectsApp';
import ProjectDetailApp from '../apps/ProjectDetailApp';
import SkillsApp from '../apps/SkillsApp';
import ResumeApp from '../apps/ResumeApp';
import ContactApp from '../apps/ContactApp';
import AboutApp from '../apps/AboutApp';
import ServicesApp from '../apps/ServicesApp';
import MobileWindow from '../mobile/MobileWindow';

const APPS: Record<AppId, ComponentType<{ window: WindowState }>> = {
  about: AboutApp,
  projects: ProjectsApp,
  'project-detail': ProjectDetailApp,
  services: ServicesApp,
  skills: SkillsApp,
  resume: ResumeApp,
  contact: ContactApp,
};

export default function WindowManager() {
  const windows = useDesktopStore((s) => s.windows);
  const focusedWindowId = useDesktopStore((s) => s.focusedWindowId);
  const isMobile = useIsMobile();

  if (isMobile) {
    const visible = windows.find((w) => w.id === focusedWindowId && !w.isMinimized);
    if (!visible) return null;
    const App = APPS[visible.appId];
    const titled: WindowState = {
      ...visible,
      title: visible.title || APP_TITLES[visible.appId],
    };
    return (
      <AnimatePresence>
        <MobileWindow key={titled.id} window={titled}>
          <App window={titled} />
        </MobileWindow>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {windows.map((win) => {
        const App = APPS[win.appId];
        const titled: WindowState = {
          ...win,
          title: win.title || APP_TITLES[win.appId],
        };
        return (
          <Window key={win.id} window={titled}>
            <App window={titled} />
          </Window>
        );
      })}
    </AnimatePresence>
  );
}
