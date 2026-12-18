'use client';

import { useState, useMemo } from 'react';
import { Database, Zap, Cpu } from 'lucide-react';
import { cn } from '@/lib/utils';

const CORPUS = [
  { id: 'doc-1', title: 'pgvector HNSW Index Tuning', bm25: 0.92, vec: 0.88, latency: '11ms' },
  { id: 'doc-2', title: 'Local ONNX CPU Embeddings (fastembed)', bm25: 0.64, vec: 0.95, latency: '14ms' },
  { id: 'doc-3', title: 'PostgreSQL ts_rank_cd(32) Length Norm', bm25: 0.96, vec: 0.71, latency: '9ms' },
  { id: 'doc-4', title: 'Single-Query DISTINCT ON Deduplication', bm25: 0.78, vec: 0.84, latency: '12ms' },
];

export default function HybridSearchSandbox() {
  const [alpha, setAlpha] = useState(0.5); // 0 = pure BM25, 1 = pure Vector

  const ranked = useMemo(() => {
    return [...CORPUS]
      .map((d) => ({
        ...d,
        score: Number(((1 - alpha) * d.bm25 + alpha * d.vec).toFixed(3)),
      }))
      .sort((a, b) => b.score - a.score);
  }, [alpha]);

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
            <Database className="h-3 w-3" /> In-Engine Hybrid Fusion Simulator
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-white">
            PolyVector BM25 + HNSW Score Fusion (Zero API Cost)
          </h3>
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
          <Zap className="h-3 w-3" /> 3.2× faster than ES Hybrid
        </div>
      </div>

      {/* Fusion Weight Slider */}
      <div className="rounded-xl border border-white/10 bg-zinc-950 p-3.5 space-y-2">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="text-zinc-400">
            BM25 Lexical: <strong className="text-white">{Math.round((1 - alpha) * 100)}%</strong>
          </span>
          <span className="inline-flex items-center gap-1 text-sky-400">
            <Cpu className="h-3 w-3" /> ONNX Local CPU
          </span>
          <span className="text-zinc-400">
            HNSW Vector: <strong className="text-white">{Math.round(alpha * 100)}%</strong>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={alpha}
          onChange={(e) => setAlpha( parseFloat(e.target.value) )}
          className="w-full accent-sky-400 cursor-pointer"
        />
      </div>

      {/* Live Ranked Results */}
      <div className="space-y-2">
        {ranked.map((doc, idx) => (
          <div
            key={doc.id}
            className={cn(
              'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-all',
              idx === 0
                ? 'border-sky-500/50 bg-sky-500/10'
                : 'border-white/10 bg-zinc-950'
            )}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs font-bold text-sky-400">#{idx + 1}</span>
              <span className="truncate text-xs font-medium text-white">{doc.title}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0 font-mono text-[11px]">
              <span className="text-zinc-500">{doc.latency}</span>
              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-300 border border-emerald-500/30">
                {doc.score.toFixed(3)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
