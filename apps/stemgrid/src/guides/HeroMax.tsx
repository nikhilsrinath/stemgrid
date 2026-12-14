'use client';
/* Max in 3D in a lesson's hero (public/guides/assets/max.js, `pnpm --filter @stemgrid/mascot build:blog`): he waves
   in, says the lesson's puzzle, and says something new when tapped. Without WebGL, the script or with reduced motion
   he is still there, as his flat head. */
import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/onboard/sound';
import { MaxHead } from '@/ui/MaxLogo';
import { Inline } from './Inline';

type Guide3D = { enter: (pose: string) => void; say: (ms: number) => void };
declare global {
  interface Window { StemGridMax?: { guide: (c: HTMLCanvasElement, o: { theme: string; still: boolean; onTap: () => void }) => Guide3D } }
}

const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } };

export default function HeroMax({ lines }: { lines: string[] }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [line, setLine] = useState(0);
  const [shown, setShown] = useState(false);
  const [flat, setFlat] = useState(false);
  const [ready, setReady] = useState(false);
  const tapped = () => { sfx.pick(); setLine((l) => (l + 1) % lines.length); };
  const tap = useRef(tapped); tap.current = tapped;

  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setShown(true), still ? 0 : 1300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!ready || !canvas.current) return;
    const M = window.StemGridMax;
    if (!M?.guide || !webgl()) { setFlat(true); return; }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      const max = M.guide(canvas.current, { theme: 'orange', still, onTap: () => tap.current() });
      max.enter('wave');
      setTimeout(() => max.say(1800), still ? 0 : 1300);
    } catch { setFlat(true); }
  }, [ready]);

  return (
    <div className="stage" onClick={flat ? tapped : undefined}>
      {flat
        ? <div className="fallback"><MaxHead /></div>
        : <canvas ref={canvas} role="img" aria-label="Max, the StemGrid robot. Tap him!" />}
      <div className={`bubble${shown ? ' on' : ''}`} aria-live="polite"><Inline text={lines[line]} /></div>
      <Script src="/guides/assets/max.js" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setFlat(true)} />
    </div>
  );
}
