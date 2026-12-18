'use client';

import { useEffect, useState } from 'react';
import { useDesktopStore } from '@/stores/desktopStore';
import { projects } from '@/lib/data/projects';

const SKILLS_JSON = `{
  "frontend":  ["React", "Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand"],
  "mobile":    ["React Native", "Expo", "Push Notifications", "Offline Sync"],
  "backend":   ["Supabase", "PostgreSQL", "NestJS", "Spring Boot", "REST APIs"],
  "medical3d": ["Cornerstone3D", "VTK.js", "DICOM MPR", "WebGL"],
  "commerce":  ["Shopify Liquid", "Bilingual RTL/LTR", "Cloudflare", "Paymob / Stripe"],
  "cp":        ["Python", "A2SV Alumni", "Codeforces"]
}`;

function useTypewriter(text: string, speed = 8) {
  const [out, setOut] = useState('');
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i += 6;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

interface LogEntry {
  cmd: string;
  output: string;
}

const QUICK_COMMANDS = ['help', 'projects', 'open darb', 'open activo', 'resume', 'contact'];

export default function SkillsApp() {
  const openWindow = useDesktopStore((s) => s.openWindow);
  const typed = useTypewriter(SKILLS_JSON);
  const done = typed.length >= SKILLS_JSON.length;

  const [input, setInput] = useState('');
  const [history, setHistory] = useState<LogEntry[]>([]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let output = '';
    if (cmd === 'help') {
      output =
        'Available commands: projects, open <slug> (darb | polyvector | 3fn | activo-store | flexcode | whispyr-ai | 3d-diagnotix), resume, services, contact, whoami, clear';
    } else if (cmd === 'whoami') {
      output = 'Ammar Alaa — Product Engineer & Software Architect (Cairo, GMT+2).';
    } else if (cmd === 'projects') {
      output = projects.map((p) => `• ${p.slug} — ${p.title} [${p.metric}]`).join('\n');
    } else if (cmd === 'resume') {
      openWindow('resume');
      output = 'Opening Resume.pdf…';
    } else if (cmd === 'services') {
      openWindow('services');
      output = 'Opening Services & Deliverables…';
    } else if (cmd === 'contact') {
      openWindow('contact');
      output = 'Opening New Message…';
    } else if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim();
      const match = projects.find(
        (p) => p.slug.toLowerCase().includes(target) || p.id.toLowerCase().includes(target)
      );
      if (match) {
        openWindow('project-detail', { projectId: match.id, project: match });
        output = `Launching ${match.title}…`;
      } else {
        output = `Project "${target}" not found. Try: darb, activo, flexcode, whispyr, 3d-diagnotix`;
      }
    } else {
      output = `Command not recognized: "${raw}". Type "help" or click a command chip below.`;
    }

    setHistory((prev) => [...prev, { cmd: raw, output }]);
    setInput('');
  };

  return (
    <div className="flex h-full flex-col bg-black p-4 font-mono text-[13px] text-emerald-300">
      <div className="flex-1 overflow-y-auto space-y-3">
        <div className="text-white/40">Last login: today on ttys000 · AmmarOS Shell v2.0</div>
        <div>
          <span className="text-sky-400">ammar@os</span>
          <span className="text-white/50"> ~ </span>
          <span className="text-white">$ </span>cat skills.json
        </div>
        <pre className="whitespace-pre-wrap text-emerald-200 leading-relaxed">{typed}</pre>

        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            <div>
              <span className="text-sky-400">ammar@os</span>
              <span className="text-white/50"> ~ </span>
              <span className="text-white">$ </span>
              <span>{entry.cmd}</span>
            </div>
            <pre className="whitespace-pre-wrap text-xs text-zinc-300 leading-relaxed">{entry.output}</pre>
          </div>
        ))}
      </div>

      {done && (
        <div className="mt-3 border-t border-white/10 pt-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_COMMANDS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => runCommand(c)}
                className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300 hover:border-sky-400/50 hover:text-white transition-colors"
              >
                $ {c}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCommand(input);
            }}
            className="flex items-center gap-2"
          >
            <span className="text-sky-400">ammar@os</span>
            <span className="text-white/50">~</span>
            <span className="text-white">$</span>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (e.g. help, open darb)…"
              className="flex-1 bg-transparent text-white outline-none placeholder:text-white/30"
            />
          </form>
        </div>
      )}
    </div>
  );
}
