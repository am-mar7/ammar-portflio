'use client';

import { useState } from 'react';
import { Check, Dumbbell, Flame, Zap, Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';

type Mode = 'fast' | 'lifter';

interface Exercise {
  id: string;
  name: string;
  target: string;
  sets: number;
  weight: number;
  done: boolean;
}

const INITIAL_EXERCISES: Exercise[] = [
  { id: '1', name: 'Incline Dumbbell Press', target: '3 × 10 reps', sets: 3, weight: 32, done: true },
  { id: '2', name: 'Weighted Pull-Ups', target: '3 × 8 reps', sets: 3, weight: 15, done: false },
  { id: '3', name: 'Cable Lateral Raise', target: '4 × 15 reps', sets: 4, weight: 12, done: false },
];

export default function DarbMobileSandbox() {
  const [mode, setMode] = useState<Mode>('fast');
  const [exercises, setExercises] = useState<Exercise[]>(INITIAL_EXERCISES);

  const completedCount = exercises.filter((e) => e.done).length;
  const progress = Math.round((completedCount / exercises.length) * 100);

  const toggleDone = (id: string) => {
    setExercises((prev) => prev.map((ex) => (ex.id === id ? { ...ex, done: !ex.done } : ex)));
  };

  const adjustWeight = (id: string, delta: number) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, weight: Math.max(0, ex.weight + delta) } : ex))
    );
  };

  const markAllFast = () => {
    const allDone = completedCount === exercises.length;
    setExercises((prev) => prev.map((ex) => ({ ...ex, done: !allDone })));
  };

  return (
    <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl border border-white/10 bg-zinc-900/70 p-5">
      {/* Left explanation & mode switcher */}
      <div className="flex-1 space-y-4">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] text-purple-300">
          Interactive Mobile UX Demo
        </div>
        <h3 className="text-lg font-semibold text-white">
          Darb &ldquo;5-Year-Old UX&rdquo; Dual-Speed Logger
        </h3>
        <p className="text-xs leading-relaxed text-zinc-400">
          Clients switch seamlessly between <strong className="text-white">1-Tap Fast Mode</strong> (zero friction completion) and <strong className="text-white">Lifter Mode</strong> (progressive overload weight &amp; set tracking). Try tapping inside the phone simulator.
        </p>

        <div className="inline-flex rounded-xl border border-white/10 bg-zinc-950 p-1">
          <button
            type="button"
            onClick={() => setMode('fast')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
              mode === 'fast' ? 'bg-sky-500 text-white shadow' : 'text-zinc-400 hover:text-white'
            )}
          >
            <Zap className="h-3.5 w-3.5" /> 1-Tap Fast Mode
          </button>
          <button
            type="button"
            onClick={() => setMode('lifter')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all',
              mode === 'lifter' ? 'bg-purple-500 text-white shadow' : 'text-zinc-400 hover:text-white'
            )}
          >
            <Dumbbell className="h-3.5 w-3.5" /> Lifter Mode
          </button>
        </div>
      </div>

      {/* Right iPhone Frame */}
      <div className="w-full max-w-[290px] shrink-0 rounded-[32px] border-[6px] border-zinc-800 bg-zinc-950 p-3.5 shadow-2xl shadow-black/80 ring-1 ring-white/15">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-zinc-800" />

        {/* App Header */}
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-[10px] font-mono text-zinc-500">UPPER BODY A · دَرْب</div>
            <div className="text-sm font-semibold text-white">Today&apos;s Session</div>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-mono text-emerald-300 border border-emerald-500/30">
            <Flame className="h-3 w-3" /> {progress}%
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-linear-to-r from-sky-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Exercise List */}
        <div className="space-y-2">
          {exercises.map((ex) => (
            <div
              key={ex.id}
              onClick={() => mode === 'fast' && toggleDone(ex.id)}
              className={cn(
                'rounded-xl border p-2.5 transition-all',
                mode === 'fast' && 'cursor-pointer',
                ex.done
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-white/10 bg-zinc-900/90 hover:border-white/20'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-xs font-medium text-white">{ex.name}</div>
                  <div className="text-[10px] text-zinc-400">{ex.target}</div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDone(ex.id);
                  }}
                  className={cn(
                    'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors',
                    ex.done
                      ? 'border-emerald-400 bg-emerald-500 text-zinc-950'
                      : 'border-white/20 bg-white/5 text-transparent hover:border-white/40'
                  )}
                >
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </button>
              </div>

              {mode === 'lifter' && (
                <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[11px]">
                  <span className="font-mono text-zinc-400">{ex.sets} sets</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustWeight(ex.id, -2.5)}
                      className="rounded bg-white/10 p-0.5 text-white hover:bg-white/20"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[44px] text-center font-mono font-semibold text-sky-300">
                      {ex.weight} kg
                    </span>
                    <button
                      type="button"
                      onClick={() => adjustWeight(ex.id, 2.5)}
                      className="rounded bg-white/10 p-0.5 text-white hover:bg-white/20"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={markAllFast}
          className="mt-3 w-full rounded-xl bg-sky-500 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-400"
        >
          {completedCount === exercises.length ? 'Reset Workout' : '1-Tap Complete Workout'}
        </button>
      </div>
    </div>
  );
}
