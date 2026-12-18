'use client';

import { useState } from 'react';
import { Shield, Lock, Unlock, Clock, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const APPS = [
  { id: 'ig', name: 'Instagram', category: 'Social (Hard-Locked)', allowed: false },
  { id: 'tt', name: 'TikTok Lite', category: 'Lite Package Mapped', allowed: false },
  { id: 'ch', name: 'Chrome Browser', category: 'Allowlist Exempt', allowed: true },
];

export default function FocusLockSandbox() {
  const [locked, setLocked] = useState(true);
  const [clockTamper, setClockTamper] = useState(false);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
            <Shield className="h-3 w-3" /> 0-Accessibility Policy-Safe Loop
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-white">
            DetoxLock 400ms Scout &amp; Monotonic Anti-Tamper
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocked((v) => !v)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
              locked
                ? 'border-sky-500/50 bg-sky-500/20 text-sky-200'
                : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
            )}
          >
            {locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
            {locked ? 'Focus Session Active' : 'Session Idle'}
          </button>
          <button
            type="button"
            onClick={() => setClockTamper((v) => !v)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
              clockTamper
                ? 'border-amber-500/50 bg-amber-500/20 text-amber-200'
                : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
            )}
          >
            <Clock className="h-3.5 w-3.5" />
            {clockTamper ? 'System Clock Rewound!' : 'Simulate Clock Tamper'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {APPS.map((app) => {
          const isBlocked = locked && !app.allowed;
          return (
            <div
              key={app.id}
              className={cn(
                'rounded-xl border p-3.5 transition-all',
                isBlocked
                  ? 'border-rose-500/40 bg-rose-500/10'
                  : 'border-emerald-500/30 bg-emerald-500/10'
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{app.name}</span>
                {isBlocked ? (
                  <Lock className="h-4 w-4 text-rose-400" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                )}
              </div>
              <div className="mt-1 font-mono text-[10px] text-zinc-400">{app.category}</div>
              <div className="mt-2 font-mono text-[11px] font-semibold">
                {isBlocked ? (
                  <span className="text-rose-300">BLOCKED (400ms Scout)</span>
                ) : (
                  <span className="text-emerald-300">ALLOWED</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-white/10 bg-zinc-950 px-3.5 py-2.5 font-mono text-[11px] text-zinc-300">
        {clockTamper
          ? '⚠ Wall-clock rollback detected — Monotonic elapsedRealtime() kept lock intact.'
          : '✓ 39/39 unit tests passing · 400ms foreground scout + 15s usage accountant active.'}
      </div>
    </div>
  );
}
