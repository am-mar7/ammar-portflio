'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticCursor() {
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(target?.dataset.cursor || null);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [rawX, rawY]);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[9998] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: label ? 'auto' : 14,
          height: label ? 26 : 14,
          paddingLeft: label ? 10 : 0,
          paddingRight: label ? 10 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        className="flex items-center justify-center rounded-full border border-sky-400/50 bg-zinc-950/85 text-[10px] font-mono font-semibold uppercase tracking-wider text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.35)] backdrop-blur-md"
      >
        {label ? <span>{label}</span> : <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />}
      </motion.div>
    </motion.div>
  );
}
