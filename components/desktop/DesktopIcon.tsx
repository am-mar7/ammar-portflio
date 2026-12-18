'use client';

import { useDesktopStore } from '@/stores/desktopStore';
import { AppId } from '@/types/window';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';
import { playUiTick } from '@/lib/utils/sound';

interface DesktopIconProps {
  appId: AppId;
  label: string;
  Icon: LucideIcon;
  badge?: string;
  className?: string;
}

export default function DesktopIcon({ appId, label, Icon, badge, className }: DesktopIconProps) {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const windows = useDesktopStore((s) => s.windows);
  const soundEnabled = useDesktopStore((s) => s.soundEnabled);
  const isOpen = windows.some((w) => w.appId === appId && !w.isMinimized);

  return (
    <button
      type="button"
      onClick={() => {
        playUiTick(soundEnabled, 'open');
        openWindow(appId);
      }}
      className={cn(
        'desktop-icon group relative flex w-24 flex-col items-center gap-1.5 rounded-xl p-2 text-white/90 transition-all',
        'hover:bg-white/10 focus:bg-white/15 focus:outline-none active:scale-95',
        isOpen && 'bg-white/10 ring-1 ring-sky-400/30',
        className
      )}
    >
      {badge && (
        <span className="absolute -top-1 right-1 z-10 rounded-full bg-sky-500 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white shadow-md">
          {badge}
        </span>
      )}
      <span
        className={cn(
          'flex h-13 w-13 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md ring-1 ring-white/15 transition-transform group-hover:scale-105',
          isOpen && 'ring-sky-400/50 bg-sky-500/15'
        )}
      >
        <Icon className="h-6 w-6" strokeWidth={1.7} />
      </span>
      <span className="line-clamp-2 max-w-full text-center text-[11px] font-medium leading-tight drop-shadow-md">
        {label}
      </span>
      {isOpen && <span className="h-1 w-1 rounded-full bg-sky-400" />}
    </button>
  );
}
