/* A lesson's text with its two inline marks drawn: **bold** and [label](href). Internal links stay on the site;
   https links open in a new tab. Nothing else is interpreted, so lesson text can never inject markup. */
import type { ReactNode } from 'react';

const MARK = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(MARK)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    if (m[1] !== undefined) out.push(<b key={m.index}>{m[1]}</b>);
    else {
      const href = m[3];
      const external = /^https?:\/\//.test(href);
      out.push(
        <a key={m.index} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {m[2]}
        </a>,
      );
    }
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return <>{out}</>;
}
