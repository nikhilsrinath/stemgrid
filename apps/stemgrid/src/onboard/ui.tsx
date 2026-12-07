'use client';

/* The pieces every onboarding screen is made of: the frame (top bar, the screen, the bottom bar), the chunky
   buttons, and option tiles. One decision per screen; the main button is always bottom-right, grey until there is
   something to continue with. Arrow keys move between options (data-key), Enter picks one, and Enter again presses the
   main button (data-primary); number keys pick an option straight away (see useKeys). */

import { useEffect, useState, type ReactNode } from 'react';
import { isMuted, setMuted, sfx } from './sound';
import o from './onboard.module.css';

/** Options are the screen's [data-key] buttons. */
const options = () => [...document.querySelectorAll<HTMLButtonElement>('[data-key]')].filter(b => !b.disabled && b.offsetParent !== null);
const chosen = (b: Element) => b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-checked') === 'true';
const DIRS: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };

/** Moves focus to the nearest option in the arrow's direction (so grids and rows both feel natural); with none that
    way, to the next or previous option, wrapping round. With no option focused yet, focuses the chosen one, or the first. */
function moveFocus(key: string) {
  const opts = options(); if (!opts.length) return false;
  const cur = document.activeElement as HTMLButtonElement | null;
  if (!cur || !opts.includes(cur)) { (opts.find(chosen) ?? opts[0]).focus(); return true; }
  const [dx, dy] = DIRS[key];
  const mid = (el: Element) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  const c = mid(cur);
  let best: HTMLButtonElement | null = null, score = Infinity;
  for (const b of opts) {
    if (b === cur) continue;
    const m = mid(b), vx = m.x - c.x, vy = m.y - c.y;
    const along = vx * dx + vy * dy, across = Math.abs(vx * dy - vy * dx);
    if (along <= 4) continue;
    const sc = along + across * 2;
    if (sc < score) { score = sc; best = b; }
  }
  if (!best) { const i = opts.indexOf(cur), step = dx + dy > 0 ? 1 : -1; best = opts[(i + step + opts.length) % opts.length]; }
  best.focus();
  return true;
}

/** The keyboard on every onboarding screen:
    - arrow keys move between the options; Enter (or Space) picks the one with focus
    - Enter on the option already picked, or with no option in focus, presses the main button (Check, Continue)
    - number keys pick an option straight away */
export function useKeys() {
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement)?.closest?.('input, textarea, select, [role="dialog"]')) return;
      const active = document.activeElement as HTMLElement | null;
      const primary = document.querySelector<HTMLButtonElement>('[data-primary]:not(:disabled)');
      if (e.key in DIRS) {
        if (moveFocus(e.key)) e.preventDefault();
        return;
      }
      if (e.key === 'Enter') {
        if (e.repeat) { e.preventDefault(); return; }
        const opt = active?.closest<HTMLButtonElement>('[data-key]');
        if (opt && !opt.disabled) {
          // first Enter picks it (the button's own click); once it's picked, Enter moves on
          if (chosen(opt) && primary) { e.preventDefault(); primary.click(); }
          return;
        }
        if (primary && (!active || active === document.body || !active.closest('button, a'))) { e.preventDefault(); primary.click(); }
        return;
      }
      if (/^[1-9]$/.test(e.key)) {
        const b = document.querySelector<HTMLButtonElement>(`[data-key="${e.key}"]:not(:disabled)`);
        if (b) { b.click(); b.focus(); }
      }
    };
    addEventListener('keydown', on);
    return () => removeEventListener('keydown', on);
  }, []);
}

export function SoundToggle() {
  const [off, setOff] = useState(false);
  useEffect(() => setOff(isMuted()), []);
  return (
    <button type="button" className={o.iconBtn} aria-label={off ? 'Turn sound on' : 'Turn sound off'} aria-pressed={!off}
      onClick={() => { setMuted(!off); setOff(!off); if (off) sfx.tap(); }}>
      {off
        ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="m17 9 5 6m0-6-5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>}
    </button>
  );
}

export function TopBar({ progress, onBack, onClose, combo = 0 }: { progress?: number; onBack?: () => void; onClose?: () => void; combo?: number }) {
  return (
    <header className={o.top}>
      <div className={o.topIn}>
        {onClose ? (
          <button type="button" className={o.iconBtn} onClick={onClose} aria-label="Leave">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
          </button>
        ) : onBack ? (
          <button type="button" className={o.iconBtn} onClick={onBack} aria-label="Back">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        ) : <span className={o.iconSpace} />}
        {progress != null ? (
          <div className={`${o.bar} ${combo >= 2 ? o.barHot : ''}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
            <i style={{ width: `${Math.max(4, progress * 100)}%` }} />
            {combo >= 2 && <span className={o.combo} key={combo}>{combo} in a row</span>}
          </div>
        ) : <div className={o.barSpace} />}
        <SoundToggle />
      </div>
    </header>
  );
}

export function Button({ children, kind = 'primary', primary, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { kind?: 'primary' | 'green' | 'wrong' | 'blue' | 'fire' | 'ghost' | 'outline'; primary?: boolean }) {
  return (
    <button type="button" {...rest} data-primary={primary ? '' : undefined} className={`${o.btn} ${o['btn_' + kind]} ${rest.className ?? ''}`}
      onClick={e => { if (kind !== 'ghost') sfx.tap(); rest.onClick?.(e); }}>
      {children}
    </button>
  );
}

/** The bottom bar: something on the left (Skip, Show me), the main button on the right. glass: see-through, over a
    coloured backdrop (light or dark). */
export function BottomBar({ left, children, tone, glass }: { left?: ReactNode; children?: ReactNode; tone?: 'right' | 'wrong'; glass?: 'light' | 'dark' }) {
  return (
    <footer className={`${o.bottom} ${tone ? o['bottom_' + tone] : ''} ${glass ? o['bottom_' + glass] : ''}`}>
      <div className={o.bottomIn}>
        <div className={o.bottomLeft}>{left}</div>
        <div className={o.bottomRight}>{children}</div>
      </div>
    </footer>
  );
}

/** backdrop: a full-window layer behind the screen (the rewards' sky, the streak's embers) */
export function Frame({ top, bottom, children, wide, center, backdrop }: { top?: ReactNode; bottom?: ReactNode; children: ReactNode; wide?: boolean; center?: boolean; backdrop?: ReactNode }) {
  return (
    <div className={o.frame}>
      {backdrop}
      {top}
      <main className={`${o.main} ${wide ? o.mainWide : ''} ${center ? o.mainCenter : ''}`}>{children}</main>
      {bottom}
    </div>
  );
}

export function Tile({ icon, label, note, selected, index, onClick, layout = 'grid', disabled }: {
  icon: ReactNode; label: string; note?: string; selected?: boolean; index: number; onClick: () => void; layout?: 'grid' | 'row'; disabled?: boolean;
}) {
  return (
    <button type="button" className={`${o.tile} ${layout === 'row' ? o.tileRow : ''} ${selected ? o.tileOn : ''}`} aria-pressed={!!selected}
      data-key={index + 1} disabled={disabled} onClick={() => { sfx.pick(); onClick(); }}>
      <span className={o.tileIcon} aria-hidden="true">{icon}</span>
      <span className={o.tileText}><b>{label}</b>{note && <small>{note}</small>}</span>
      <kbd className={o.key} aria-hidden="true">{index + 1}</kbd>
    </button>
  );
}
