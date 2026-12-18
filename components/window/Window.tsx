'use client';

import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDesktopStore } from '@/stores/desktopStore';
import { WindowState } from '@/types/window';
import WindowControls from './WindowControls';
import { cn } from '@/lib/utils';

interface WindowProps {
  window: WindowState;
  children: React.ReactNode;
}

export default function Window({ window: win, children }: WindowProps) {
  const { focusWindow, updatePosition, updateSize, maximizeWindow, focusedWindowId } =
    useDesktopStore();
  const dragStart = useRef<{ mx: number; my: number; wx: number; wy: number } | null>(null);
  const resizeStart = useRef<{ mx: number; my: number; w: number; h: number } | null>(null);
  const isFocused = focusedWindowId === win.id;

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if ((e.target as HTMLElement).closest('button')) return;
      focusWindow(win.id);
      if (win.isMaximized) return;

      dragStart.current = {
        mx: e.clientX,
        my: e.clientY,
        wx: win.position.x,
        wy: win.position.y,
      };
      const onMove = (ev: MouseEvent) => {
        if (!dragStart.current) return;
        const maxX = Math.max(0, window.innerWidth - 160);
        const maxY = Math.max(36, window.innerHeight - 96);
        updatePosition(win.id, {
          x: Math.min(Math.max(-win.size.width + 160, dragStart.current.wx + ev.clientX - dragStart.current.mx), maxX),
          y: Math.min(Math.max(36, dragStart.current.wy + ev.clientY - dragStart.current.my), maxY),
        });
      };
      const onUp = () => {
        dragStart.current = null;
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [win.id, win.position, win.size.width, win.isMaximized, focusWindow, updatePosition]
  );

  const handleResizeMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      focusWindow(win.id);
      if (win.isMaximized) return;

      resizeStart.current = {
        mx: e.clientX,
        my: e.clientY,
        w: win.size.width,
        h: win.size.height,
      };
      const onMove = (ev: MouseEvent) => {
        if (!resizeStart.current) return;
        updateSize(win.id, {
          width: Math.max(400, Math.min(window.innerWidth - win.position.x - 16, resizeStart.current.w + ev.clientX - resizeStart.current.mx)),
          height: Math.max(320, Math.min(window.innerHeight - win.position.y - 76, resizeStart.current.h + ev.clientY - resizeStart.current.my)),
        });
      };
      const onUp = () => {
        resizeStart.current = null;
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    },
    [win.id, win.size, win.position, win.isMaximized, focusWindow, updateSize]
  );

  if (win.isMinimized) return null;

  const style = win.isMaximized
    ? { top: 36, left: 0, width: '100vw', height: 'calc(100vh - 36px)', zIndex: win.zIndex }
    : { top: win.position.y, left: win.position.x, width: win.size.width, height: win.size.height, zIndex: win.zIndex };

  return (
    <motion.div
      key={win.id}
      className={cn(
        'absolute flex flex-col overflow-hidden border bg-zinc-950/90 backdrop-blur-2xl',
        win.isMaximized ? 'rounded-none' : 'rounded-2xl',
        isFocused
          ? 'border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.75)]'
          : 'border-white/10 shadow-xl shadow-black/40 opacity-95'
      )}
      style={style}
      initial={{ scale: 0.94, opacity: 0, y: 14 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.94, opacity: 0, y: 14 }}
      transition={{ type: 'spring', damping: 28, stiffness: 380, mass: 0.8 }}
      onMouseDown={() => focusWindow(win.id)}
    >
      {/* Title bar */}
      <div
        data-cursor="Drag"
        className="flex h-11 shrink-0 cursor-move select-none items-center justify-between border-b border-white/10 bg-zinc-900/70 px-4"
        onMouseDown={handleMouseDown}
        onDoubleClick={() => maximizeWindow(win.id)}
      >
        <div className="flex items-center gap-3 min-w-0">
          <WindowControls windowId={win.id} />
          <span className="truncate text-xs font-medium tracking-wide text-white/80 font-mono">
            {win.title}
          </span>
        </div>
        <span className="hidden sm:inline text-[10px] font-mono text-white/30">
          Double-click to {win.isMaximized ? 'restore' : 'expand'}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">{children}</div>

      {/* Resize handle */}
      {!win.isMaximized && (
        <div
          onMouseDown={handleResizeMouseDown}
          aria-hidden
          className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize group"
        >
          <span className="absolute bottom-1.5 right-1.5 h-2 w-2 border-r-2 border-b-2 border-white/25 group-hover:border-sky-400 transition-colors" />
        </div>
      )}
    </motion.div>
  );
}
