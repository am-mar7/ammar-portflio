'use client';

import { useState } from 'react';
import { Crosshair } from 'lucide-react';

export default function MedicalViewportSandbox() {
  const [coords, setCoords] = useState({ x: 52, y: 48, z: 50 });

  const handleViewportMove = (plane: 'axial' | 'coronal' | 'sagittal', e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = Math.round(Math.min(95, Math.max(5, ((e.clientX - rect.left) / rect.width) * 100)));
    const py = Math.round(Math.min(95, Math.max(5, ((e.clientY - rect.top) / rect.height) * 100)));

    if (plane === 'axial') setCoords((c) => ({ ...c, x: px, y: py }));
    if (plane === 'coronal') setCoords((c) => ({ ...c, x: px, z: py }));
    if (plane === 'sagittal') setCoords((c) => ({ ...c, y: px, z: py }));
  };

  const planes = [
    { id: 'axial' as const, label: 'AXIAL (Z)', cx: coords.x, cy: coords.y, accent: 'border-cyan-400/50', line: 'bg-cyan-400/70' },
    { id: 'coronal' as const, label: 'CORONAL (Y)', cx: coords.x, cy: coords.z, accent: 'border-emerald-400/50', line: 'bg-emerald-400/70' },
    { id: 'sagittal' as const, label: 'SAGITTAL (X)', cx: coords.y, cy: coords.z, accent: 'border-amber-400/50', line: 'bg-amber-400/70' },
  ];

  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
            <Crosshair className="h-3 w-3" /> Synchronized MPR Crosshair Simulation
          </span>
          <h3 className="mt-1.5 text-base font-semibold text-white">
            3D CBCT Multi-Planar Reconstruction Viewports
          </h3>
        </div>
        <div className="font-mono text-[11px] text-zinc-400">
          World: X:{coords.x}mm · Y:{coords.y}mm · Z:{coords.z}mm
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {planes.map((p) => (
          <div
            key={p.id}
            onMouseMove={(e) => handleViewportMove(p.id, e)}
            className={`relative aspect-square cursor-crosshair overflow-hidden rounded-xl border ${p.accent} bg-zinc-950 select-none`}
          >
            {/* Simulated anatomical radial density */}
            <div
              className="absolute inset-0 opacity-45"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(226,232,240,0.28) 0%, rgba(148,163,184,0.14) 36%, rgba(15,23,42,0.9) 70%)',
              }}
            />
            {/* Crosshair X & Y */}
            <div
              className={`pointer-events-none absolute inset-x-0 h-px ${p.line}`}
              style={{ top: `${p.cy}%` }}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 w-px ${p.line}`}
              style={{ left: `${p.cx}%` }}
            />
            {/* Intersection node */}
            <div
              className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-black/60"
              style={{ left: `${p.cx}%`, top: `${p.cy}%` }}
            />
            <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-white/80">
              {p.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[11px] font-mono text-zinc-400">
        Move cursor across any viewport to scrub synchronized orthogonal DICOM slice coordinates.
      </p>
    </div>
  );
}
