'use client';

import { useEffect, useRef } from 'react';
import { startSimulator, type Simulator } from './engine';
import styles from './styles';
import markup from './markup';

/* The simulator with nothing around it: no accounts, no saving. Used by the stand-alone simulator app.
   On mount it adds the stylesheet and markup and starts the engine; on unmount it stops the engine and
   removes both, so the simulator's global CSS (html, body, button) never stays on another page.
   Safe under React Strict Mode's mount → unmount → mount. */
export default function SimulatorCanvas({ onReady }: { onReady?: (sim: Simulator) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const ready = useRef(onReady);
  ready.current = onReady;

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const style = document.createElement('style');
    style.dataset.stemgrid = 'simulator';
    style.textContent = styles;
    document.head.appendChild(style);
    el.innerHTML = markup;
    const sim = startSimulator();
    ready.current?.(sim);
    return () => {
      sim.stop();
      el.innerHTML = '';
      style.remove();
    };
  }, []);

  return <div ref={host} style={{ position: 'fixed', inset: 0 }} />;
}
