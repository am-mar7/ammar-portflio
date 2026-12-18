'use client';

import { Suspense, useState } from 'react';
import { Layers, Sparkles, ShieldCheck, Terminal, FileText, Mail, LucideIcon } from 'lucide-react';
import { WhatsappIcon } from '@/components/WhatsappIcon';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { useBootSequence } from '@/hooks/useBootSequence';
import { useUrlSync } from '@/hooks/useUrlSync';
import { useDesktopStore } from '@/stores/desktopStore';
import { AppId } from '@/types/window';
import Wallpaper from './Wallpaper';
import BootScreen from './BootScreen';
import DesktopIcon from './DesktopIcon';
import Taskbar from './Taskbar';
import TopBar from './TopBar';
import DesktopWidgets from './DesktopWidgets';
import CommandPalette from './CommandPalette';
import MobileHome from '../mobile/MobileHome';
import WindowManager from '@/components/window/WindowManager';
import ReaderModeView from '@/components/reader/ReaderModeView';
import MagneticCursor from '@/components/creative/MagneticCursor';

const DESKTOP_ICONS: (
  | { appId: AppId; label: string; Icon: LucideIcon; badge?: string }
  | { appId: 'whatsapp'; label: string; Icon: typeof WhatsappIcon }
)[] = [
  { appId: 'projects', label: 'Selected Work', Icon: Layers, badge: 'Start' },
  { appId: 'services', label: 'Services & Offers', Icon: Sparkles },
  { appId: 'about', label: 'Proof & Story', Icon: ShieldCheck },
  { appId: 'skills', label: 'Skills Terminal', Icon: Terminal },
  { appId: 'resume', label: 'Resume.pdf', Icon: FileText },
  { appId: 'contact', label: 'New Message', Icon: Mail },
  { appId: 'whatsapp', label: 'Instant DM', Icon: WhatsappIcon },
];

function UrlSyncBridge() {
  useUrlSync();
  return null;
}

export default function Desktop() {
  const [booted, setBooted] = useState(false);
  const isMobile = useIsMobile();
  const viewMode = useDesktopStore((s) => s.viewMode);
  const windows = useDesktopStore((s) => s.windows);
  const { skipBoot } = useBootSequence(() => setBooted(true));

  const hasOpenWindow = windows.some((w) => !w.isMinimized);

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your portfolio and would like to discuss a project.'
  )}`;

  return (
    <div className="relative h-screen w-screen overflow-hidden text-white">
      <Suspense fallback={null}>
        <UrlSyncBridge />
      </Suspense>

      <Wallpaper dimmed={hasOpenWindow} />
      <TopBar />

      {viewMode === 'reader' ? (
        <ReaderModeView />
      ) : isMobile ? (
        <MobileHome />
      ) : (
        <>
          <DesktopWidgets />

          {/* Single-click Desktop Icons Rail */}
          <div className="absolute right-4 top-14 z-20 grid grid-cols-1 gap-2">
            {DESKTOP_ICONS.map((icon) =>
              icon.appId === 'whatsapp' ? (
                <a
                  key={icon.appId}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="desktop-icon group flex w-24 flex-col items-center gap-1.5 rounded-xl p-2 text-center transition-all hover:bg-white/10"
                >
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30 backdrop-blur-md transition-transform group-hover:scale-105 group-active:scale-95">
                    <WhatsappIcon className="h-6 w-6" />
                  </div>
                  <span className="text-[11px] font-medium tracking-wide text-white drop-shadow-md">
                    {icon.label}
                  </span>
                </a>
              ) : (
                <DesktopIcon
                  key={icon.appId}
                  appId={icon.appId as AppId}
                  label={icon.label}
                  Icon={icon.Icon}
                  badge={icon.badge}
                />
              )
            )}
          </div>
        </>
      )}

      <WindowManager />
      {!isMobile && viewMode === 'os' && <Taskbar />}
      <CommandPalette />
      {!isMobile && <MagneticCursor />}

      {!booted && <BootScreen onSkip={skipBoot} />}
    </div>
  );
}
