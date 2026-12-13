'use client';

/* A one-series column chart for the console's analytics (plain HTML, no chart library), drawn to the dataviz rules:
   one blue (#257de0, validated against the console's cream), thin columns (at most 24px) with a 4px rounded top on
   one baseline, a 2px gap between neighbours, a recessive hairline axis with a clean top tick, the highest value
   labelled on its column (the rest in the tooltip and the table), a tooltip on hover and keyboard focus, and a
   "Show as table" view so nothing hides behind hovering. One series, so no legend: the title names it. */

import { useId, useState } from 'react';
import c from './columns.module.css';

export type Column = { label: string; value: number; long?: string };

/** a clean top for the axis: 1, 2, 5 × a power of ten, at least the largest value */
function niceTop(max: number) {
  if (max <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(max));
  for (const m of [1, 2, 5, 10]) if (m * p >= max) return m * p;
  return 10 * p;
}
const fmt = (n: number) => n.toLocaleString('en-IN');

export default function Columns({ title, data, unit, every = 1, height = 160 }: {
  title: string; data: Column[]; unit: string; every?: number; height?: number;
}) {
  const id = useId();
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(0, ...data.map(d => d.value)), top = niceTop(max);
  const peak = max > 0 ? data.findIndex(d => d.value === max) : -1;
  const h = hover != null ? data[hover] : null;
  return (
    <figure className={c.fig} aria-labelledby={`${id}-t`}>
      <figcaption id={`${id}-t`} className={c.title}>{title}</figcaption>
      <div className={c.plot} style={{ gridTemplateRows: `${height}px auto` }}>
        <div className={c.axis} aria-hidden="true"><span>{fmt(top)}</span><span>0</span></div>
        <div className={c.area} onPointerLeave={() => setHover(null)}>
          <i className={c.grid} aria-hidden="true" />
          {data.map((d, i) => (
            <div key={i} className={c.slot} tabIndex={0} role="img" aria-label={`${d.long ?? d.label}: ${fmt(d.value)} ${unit}`}
              data-on={hover === i || undefined} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
              {d.value > 0 && <span className={c.bar} style={{ height: `${(d.value / top) * 100}%` }} />}
              {i === peak && <b className={c.peak} style={{ bottom: `${(d.value / top) * 100}%` }}>{fmt(d.value)}</b>}
            </div>
          ))}
          {h && hover != null && (
            <div className={c.tip} style={{ left: `${((hover + 0.5) / data.length) * 100}%` }} role="status">
              <b>{fmt(h.value)}</b><span>{unit}</span><small>{h.long ?? h.label}</small>
            </div>
          )}
        </div>
        <span aria-hidden="true" />
        <div className={c.labels} aria-hidden="true">
          {data.map((d, i) => <span key={i}>{i % every === 0 || i === data.length - 1 ? d.label : ''}</span>)}
        </div>
      </div>
      <details className={c.table}>
        <summary>Show as table</summary>
        <table>
          <thead><tr><th>{every > 1 ? 'Day' : 'Group'}</th><th className={c.num}>{unit[0].toUpperCase() + unit.slice(1)}</th></tr></thead>
          <tbody>{data.map((d, i) => <tr key={i}><td>{d.long ?? d.label}</td><td className={c.num}>{fmt(d.value)}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}
