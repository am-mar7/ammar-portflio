'use client';

import { useState } from 'react';
import { Send, Loader2, Check, AlertCircle } from 'lucide-react';
import { WhatsappIcon } from '@/components/WhatsappIcon';
import { useLocaleStore } from '@/stores/localeStore';
import { COPY } from '@/lib/i18n/translations';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactApp() {
  const locale = useLocaleStore((s) => s.locale);
  const t = COPY[locale];

  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+201023134890').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Ammar, I checked your portfolio and would like to discuss a project.'
  )}`;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not send message.');
        return;
      }

      setStatus('sent');
      setFeedback(t.contact.sent);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3500);
    } catch {
      setStatus('error');
      setFeedback('Network error. Try WhatsApp or mailto:hello@ammar.dev');
    }
  }

  return (
    <form
      dir={t.dir}
      onSubmit={onSubmit}
      className={cn('flex h-full flex-col bg-zinc-950 text-white', locale === 'ar' && 'font-arabic')}
    >
      <div className="grid grid-cols-[80px_1fr] gap-y-2 border-b border-white/10 px-4 py-3 text-sm">
        <label className="self-center text-white/50">{t.contact.to}</label>
        <div className="flex items-center justify-between gap-2">
          <span className="text-white/80 font-mono text-xs">hello@ammar.dev</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/25"
          >
            <WhatsappIcon className="h-3 w-3" /> {t.contact.preferWa}
          </a>
        </div>

        <label className="self-center text-white/50" htmlFor="contact-email">
          {t.contact.from}
        </label>
        <input
          id="contact-email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="rounded-sm bg-transparent px-1 -mx-1 outline-none placeholder:text-white/30 focus:bg-white/5"
        />

        <label className="self-center text-white/50" htmlFor="contact-name">
          {t.contact.name}
        </label>
        <input
          id="contact-name"
          required
          minLength={2}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={t.contact.name}
          className="rounded-sm bg-transparent px-1 -mx-1 outline-none placeholder:text-white/30 focus:bg-white/5"
        />

        <label className="self-center text-white/50" htmlFor="contact-subject">
          {t.contact.subject}
        </label>
        <input
          id="contact-subject"
          required
          minLength={2}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t.contact.subject}
          className="rounded-sm bg-transparent px-1 -mx-1 outline-none placeholder:text-white/30 focus:bg-white/5"
        />
      </div>

      <textarea
        required
        minLength={10}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={t.contact.placeholderMsg}
        className="min-h-0 flex-1 resize-none bg-transparent p-4 text-sm outline-none placeholder:text-white/30"
      />

      <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 text-xs">
          {status === 'sent' && (
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <Check className="h-3.5 w-3.5" /> {feedback}
            </span>
          )}
          {status === 'error' && (
            <span className="inline-flex items-center gap-1.5 text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" /> {feedback}
            </span>
          )}
        </span>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === 'sending' ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Send className="h-3.5 w-3.5" />
          )}
          {t.contact.send}
        </button>
      </div>
    </form>
  );
}
