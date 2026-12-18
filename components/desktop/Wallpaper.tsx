'use client';

import { useThemeStore } from '@/stores/themeStore';
import { cn } from '@/lib/utils';
import AuroraCanvas from '@/components/creative/AuroraCanvas';

interface WallpaperProps {
  dimmed?: boolean;
}

export default function Wallpaper({ dimmed = false }: WallpaperProps) {
  const theme = useThemeStore((s) => s.theme);

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-zinc-950">
      {/* Base architectural mesh */}
      <div
        className={cn(
          'absolute inset-0 transition-opacity duration-500',
          theme === 'dark'
            ? 'bg-[radial-gradient(ellipse_at_15%_15%,rgba(14,165,233,0.22)_0%,rgba(15,23,42,0.92)_48%,#030712_100%)]'
            : 'bg-[radial-gradient(ellipse_at_top_left,#fde68a_0%,#f472b6_45%,#7c3aed_100%)]'
        )}
      />

      {/* Secondary warm/emerald ambient glow */}
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }}
      />

      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Interactive constellation & spotlight canvas */}
      <AuroraCanvas />

      {/* Focus dimmer when windows are open */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 bg-black transition-opacity duration-300',
          dimmed ? 'opacity-40' : 'opacity-0'
        )}
      />
    </div>
  );
}
