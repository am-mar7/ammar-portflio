'use client';

import { useState } from 'react';
import { Sliders, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KpiWidget {
  id: string;
  label: string;
  value: string;
  delta: string;
  Icon: typeof TrendingUp;
  color: string;
}

const ALL_WIDGETS: KpiWidget[] = [
  { id: 'velocity', label: 'Lead Velocity', value: '142 / wk', delta: '+18%', Icon: TrendingUp, color: 'text-sky-400' },
  { id: 'pipeline', label: 'Active Pipeline', value: '$2.4M', delta: '+12%', Icon: DollarSign, color: 'text-emerald-400' },
  { id: 'agents', label: 'Active Brokerages', value: '38', delta: '+4', Icon: Users, color: 'text-indigo-400' },
  { id: 'sla', label: 'Avg Response SLA', value: '3m 12s', delta: '-41%', Icon: Clock, color: 'text-amber-400' },
];

export default function WhispyrDashboardSandbox() {
  const [enabledIds, setEnabledIds] = useState<string[]>(['velocity', 'pipeline', 'sla']);

  const toggleWidget = (id: string) => {
    setEnabledIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const activeWidgets = ALL_WIDGETS.filter((w) => enabledIds.includes(w.id));

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
            <Sliders className="h-3 w-3" /> Interactive SaaS Widget Customizer
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-white">
            Whispyr AI Brokerage Workspace Builder
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ALL_WIDGETS.map((w) => {
            const active = enabledIds.includes(w.id);
            return (
              <button
                key={w.id}
                type="button"
                onClick={() => toggleWidget(w.id)}
                className={cn(
                  'rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all',
                  active
                    ? 'border-sky-500/50 bg-sky-500/20 text-sky-200'
                    : 'border-white/10 bg-zinc-950 text-zinc-400 hover:text-white'
                )}
              >
                {active ? '✓ ' : '+ '}
                {w.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {activeWidgets.map((w) => {
          const Icon = w.Icon;
          return (
            <div
              key={w.id}
              className="rounded-xl border border-white/10 bg-zinc-950 p-4 transition-all"
            >
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{w.label}</span>
                <Icon className={cn('h-4 w-4', w.color)} />
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-white font-mono">{w.value}</span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  {w.delta}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
