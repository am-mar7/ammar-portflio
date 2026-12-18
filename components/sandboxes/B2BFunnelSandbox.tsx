'use client';

import { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
  { step: '01', title: 'Odoo Audit & Gap Mapping', detail: '48h technical audit of existing ERP bottlenecks and German compliance requirements.' },
  { step: '02', title: 'Custom Module Architecture', detail: 'Zero-downtime migration plan with automated accounting, inventory & CRM sync.' },
  { step: '03', title: 'Team Rollout & SLA', detail: 'Staff onboarding + continuous Silver Partner support.' },
];

export default function B2BFunnelSandbox() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
          Interactive B2B Conversion Flow
        </span>
        <h3 className="mt-1.5 text-base font-semibold text-white">
          FlexCode 3-Step ERP Efficiency Visualizer
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {STEPS.map((s, idx) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={cn(
              'rounded-xl border p-4 text-left transition-all',
              activeStep === idx
                ? 'border-sky-500/60 bg-sky-500/10 shadow-lg shadow-sky-500/10'
                : 'border-white/10 bg-zinc-950 hover:border-white/20'
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-sky-400">{s.step}</span>
              {activeStep === idx && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            </div>
            <div className="mt-2 text-sm font-semibold text-white">{s.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">{s.detail}</p>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-zinc-950 px-4 py-3 text-xs">
        <span className="text-zinc-300">
          Selected Stage: <strong className="text-white">{STEPS[activeStep].title}</strong>
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-sky-400">
          Calendly Ready <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}
