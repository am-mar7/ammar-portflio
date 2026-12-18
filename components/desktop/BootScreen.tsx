'use client';

interface BootScreenProps {
  onSkip?: () => void;
}

export default function BootScreen({ onSkip }: BootScreenProps) {
  return (
    <div
      id="boot-screen"
      onClick={onSkip}
      className="fixed inset-0 z-[9999] flex cursor-pointer flex-col items-center justify-center bg-zinc-950 text-white"
    >
      <div id="boot-logo" className="text-5xl sm:text-6xl font-semibold tracking-tight">
        Ammar<span className="text-sky-400">OS</span>
      </div>
      <div id="boot-text" className="mt-4 font-mono text-xs uppercase tracking-[0.28em] text-white/45">
        Initializing workspace · Cairo GMT+2
      </div>
      <div className="mt-8 h-[2px] w-56 overflow-hidden rounded-full bg-white/10">
        <div id="boot-progress-fill" className="h-full w-full origin-left bg-sky-400" />
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSkip?.();
        }}
        className="mt-8 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/60 transition-colors hover:bg-white/10 hover:text-white"
      >
        Click anywhere to skip →
      </button>
    </div>
  );
}
