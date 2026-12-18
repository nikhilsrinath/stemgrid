'use client';

/* "Contact us" in the landing footer: opens a panel over the page instead of sending you to another site.
   Left, the footer's espresso night with Max and the direct ways in (email, call, WhatsApp when set); right, a short
   note form that posts to /api/contact (stored in business_contacts, emailed to the team). A native <dialog>, so Esc,
   focus and the backdrop behave; the page's smooth wheel leaves it alone (data-native-scroll). Any link to #contact on
   the page opens it too. On a phone it rises as a sheet from the bottom. */

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { LINKS } from '@/lib/links';
import { MaxHead } from '@/ui/MaxLogo';
import c from './contact.module.css';

const TOPICS = ['Learner', 'Parent', 'School', 'Other'] as const;
const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, '')}`;

type Sent = { name: string; email: string };

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const MAIL = 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM3.5 6.5 12 13l8.5-6.5';
const PHONE = 'M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 7.2 7.2l1.4-2.1 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.1A1.5 1.5 0 0 1 5 3.5z';
const CHAT = 'M4 19.5 5.3 15A8 8 0 1 1 9 18.7zM9 10h6M9 13.5h4';

export default function Contact({ label = 'Contact us' }: { label?: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState<string>('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<Sent | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);   // the panel lives on <body>, clear of the footer's styles
  useEffect(() => setHost(document.body), []);

  const open = useCallback(() => {
    const d = box.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.dataset.sheet = '';
  }, []);
  const close = () => box.current?.close();

  useEffect(() => {
    const d = box.current;
    const onClose = () => {
      delete document.documentElement.dataset.sheet;
      if (location.hash === '#contact') history.replaceState(null, '', location.pathname + location.search);
    };
    const onHash = () => { if (location.hash === '#contact') open(); };
    d?.addEventListener('close', onClose);
    addEventListener('hashchange', onHash);
    onHash();
    return () => { d?.removeEventListener('close', onClose); removeEventListener('hashchange', onHash); };
  }, [open, host]);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!topic) { setError('Pick who you are.'); return; }
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setBusy(true); setError(null);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...f, topic }) });
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "We couldn't send that just now. Try again in a moment.");
      setSent({ name: out.name || f.name.split(/\s+/)[0], email: f.email });
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  const ways = [
    LINKS.email && { icon: MAIL, title: 'Email', value: LINKS.email, href: `mailto:${LINKS.email}` },
    LINKS.phone && { icon: PHONE, title: 'Call', value: LINKS.phone, href: tel(LINKS.phone) },
    LINKS.whatsapp && { icon: CHAT, title: 'WhatsApp', value: 'Chat with us', href: LINKS.whatsapp },
  ].filter(Boolean) as { icon: string; title: string; value: string; href: string }[];

  return (
    <>
      <button type="button" className={c.trigger} onClick={open} aria-haspopup="dialog">{label}</button>
      {host && createPortal(<dialog ref={box} className={c.dialog} aria-labelledby="contact-title" data-native-scroll
        onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <div className={c.card}>
          <button type="button" className={c.x} onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>

          <aside className={c.side}>
            <MaxHead className={c.max} />
            <h2 id="contact-title" className={c.h}>Say hello</h2>
            <p className={c.lede}>Questions, ideas or a school visit? A real person reads every message.</p>
            {ways.length > 0 && (
              <ul className={c.ways}>
                {ways.map(w => (
                  <li key={w.title}>
                    <a href={w.href} {...(/^https?:/.test(w.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                      <span className={c.wayIcon}><Icon d={w.icon} /></span>
                      <span><small>{w.title}</small>{w.value}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            {/* Max hiding below the panel's bottom edge, only his head up: a still picture, no motion */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={c.peek} src="/market/characters/max.webp" alt="" width={720} height={720} loading="lazy" decoding="async" />
          </aside>

          <div className={c.main}>
            {sent ? (
              <div className={c.done} role="status">
                <span className={c.tick} aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path d="M5 12.5 10 17.5 19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
                <p className={c.doneH}>Thanks, {sent.name}!</p>
                <p className={c.doneP}>We got your note. We will write back to <b>{sent.email}</b>.</p>
                <button type="button" className={c.go} onClick={close}>Done</button>
              </div>
            ) : (
              <form className={c.form} onSubmit={send} noValidate={false}>
                <p className={c.formH}>Send us a note</p>
                <fieldset className={c.topics}>
                  <legend>I am a</legend>
                  {TOPICS.map(t => (
                    <button key={t} type="button" aria-pressed={topic === t} onClick={() => { setTopic(t); setError(null); }}>{t}</button>
                  ))}
                </fieldset>
                <label className={c.field}>
                  <input className={c.input} name="name" placeholder="Your name" aria-label="Your name (required)" autoComplete="name" required minLength={2} maxLength={80} />
                  <span className={c.req} aria-hidden="true">*</span>
                </label>
                <div className={c.pair}>
                  <label className={c.field}>
                    <input className={c.input} name="email" type="email" placeholder="Email" aria-label="Email (required)" autoComplete="email" required maxLength={160} />
                    <span className={c.req} aria-hidden="true">*</span>
                  </label>
                  <input className={c.input} name="phone" type="tel" inputMode="tel" placeholder="Mobile (optional)" aria-label="Mobile number (optional)" autoComplete="tel" maxLength={20} pattern="\+?[0-9 ()\-]{7,20}" title="Digits only, like +91 98765 43210" />
                </div>
                <textarea className={`${c.input} ${c.area}`} name="message" placeholder="How can we help?" aria-label="Message" maxLength={2000} rows={4} />
                <p className={c.reqNote}><span aria-hidden="true">*</span> Name and email are required</p>
                <input name="company_fax" tabIndex={-1} autoComplete="off" className={c.trap} aria-hidden="true" />
                {error && <p className={c.err} role="alert">{error}</p>}
                <button type="submit" className={c.go} disabled={busy}>
                  {busy && <span className={c.spin} aria-hidden="true" />}{busy ? 'Sending…' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>
      </dialog>, host)}
    </>
  );
}
