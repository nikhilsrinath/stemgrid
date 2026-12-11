'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/* Paints the phone's status bar and navigation bar (the installed app's, and Chrome's toolbar) in the colour of the
   screen showing, so they blend into every theme instead of one fixed brand colour. A theme says its colour with the
   inherited CSS variable --bars (night space, a day sky, a lesson's world); a screen without one uses the first solid
   background under the top of the window, else white. Checked on every page change and once a second, as a universe,
   a day sky or a lesson's end screen can change the look without a navigation. */
const FALLBACK = '#ffffff';

function colourAtTop(probe: HTMLElement): string {
  const stack = document.elementsFromPoint(window.innerWidth / 2, 2);
  for (const el of stack) {
    const bars = getComputedStyle(el).getPropertyValue('--bars').trim();
    if (bars) return normalise(probe, bars);
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && !/rgba\(.*,\s*0\)$|transparent/.test(bg)) return bg;
  }
  return FALLBACK;
}

// a --bars value may be any CSS colour; the probe turns it into rgb() that every browser's theme-color accepts
function normalise(probe: HTMLElement, value: string) {
  probe.style.color = '';
  probe.style.color = value;
  return getComputedStyle(probe).color || FALLBACK;
}

export default function SystemBars() {
  const path = usePathname();
  useEffect(() => {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    const probe = document.createElement('i');
    probe.style.display = 'none';
    document.body.appendChild(probe);
    const tick = () => {
      if (document.hidden) return;
      const c = colourAtTop(probe);
      if (meta!.content !== c) meta!.content = c;
    };
    tick();
    const settle = window.setTimeout(tick, 300);
    const every = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearTimeout(settle);
      window.clearInterval(every);
      document.removeEventListener('visibilitychange', tick);
      probe.remove();
    };
  }, [path]);
  return null;
}
