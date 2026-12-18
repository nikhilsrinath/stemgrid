'use client';
/* A lesson card's picture on /guides: the unit's part, drawn by the app's own lesson art (the same resistor and LED
   the activities use), lying on a sunburst in the unit's colours. A unit whose part isn't drawn here yet gets Max. */
import { useId } from 'react';
import type { UnitId } from '@/content/guides';
import { LedArt, LedDefs } from '@/learn/play/led';
import { bandsOf, BigResistor } from '@/learn/play/reskit';
import { MaxHead } from '@/ui/MaxLogo';

/** The resistor value each resistor lesson shows, by lesson number (any other: 220 Ω). */
const OHMS = [220, 470, 1000, 330, 10000, 4700, 2200, 100];

export default function Thumb({ unit, lesson }: { unit: UnitId; lesson: number }) {
  const id = useId().replace(/:/g, '');
  let art: React.ReactNode;
  if (unit === 'resistors') {
    art = (
      <svg viewBox="-170 -80 340 160" className="th-art" aria-hidden="true">
        <ellipse cx="0" cy="52" rx="92" ry="8" fill="rgba(20,6,40,.2)" />
        <g transform="rotate(-12) scale(1.3)"><BigResistor bands={bandsOf(OHMS[(lesson - 1) % OHMS.length])} lead={118} /></g>
      </svg>
    );
  } else if (unit === 'leds') {
    art = (
      <svg viewBox="-90 -110 180 210" className="th-art" aria-hidden="true">
        <LedDefs id={id} />
        <g transform="translate(0 -10)"><LedArt id={id} glow={.8} rays /></g>
      </svg>
    );
  } else {
    art = <div className="th-max"><MaxHead /></div>;
  }
  return <div className="th" aria-hidden="true">{art}</div>;
}
