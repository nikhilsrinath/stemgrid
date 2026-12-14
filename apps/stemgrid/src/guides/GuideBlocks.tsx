/* A lesson section's blocks, drawn on the server in the guides' look (src/app/guides/guides.css). Every word is in
   the first response: the live activities (client components) sit beside a <noscript> copy of what they show, and
   everything else is plain HTML. */
import type { GuideBlock, Tone } from '@/content/guides';
import { appHref } from '@/lib/hosts';
import { MaxHead } from '@/ui/MaxLogo';
import Activity from './Activity';
import { Inline } from './Inline';

export type BlockContext = {
  tone: Tone;
  /** "what-is-a-resistor": for the utm_campaign on links into the app. */
  slug: string;
  /** Rendered where the lesson's quiz block sits. */
  quiz: React.ReactNode;
  /** The unit's app universe, for the unit path and the phone. */
  app?: { name: string; universe: number };
};

export const startHref = (slug: string, medium: string) =>
  appHref(`/start?utm_source=guide&utm_medium=${medium}&utm_campaign=${slug}`);

function NoScript({ text }: { text: string }) {
  return (
    <noscript>
      <p className="nojs"><Inline text={text} /></p>
    </noscript>
  );
}

/** A planet in the unit's colours with Max on top, for the phone. */
export function Planet({ tone }: { tone: Tone }) {
  return (
    <svg viewBox="0 0 200 150" width="200" height="150" aria-hidden="true">
      <defs>
        <radialGradient id="guidePlanet" cx=".35" cy=".3">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset=".25" stopColor={tone.c} />
          <stop offset="1" stopColor={tone.dk} />
        </radialGradient>
      </defs>
      <path d="M8 92a92 22 0 0 1 184 0" fill="none" stroke={tone.c2} strokeWidth="5" />
      <circle cx="100" cy="82" r="46" fill="url(#guidePlanet)" />
      <path d="M8 92a92 22 0 0 0 184 0" fill="none" stroke={tone.c2} strokeWidth="5" />
      <g transform="translate(80 14) scale(.62)">
        <MaxHead />
      </g>
    </svg>
  );
}

function Block({ b, ctx }: { b: GuideBlock; ctx: BlockContext }) {
  switch (b.type) {
    case 'p':
      return <p><Inline text={b.text} /></p>;
    case 'h3':
      return <h3 id={b.id}><Inline text={b.text} /></h3>;
    case 'list': {
      const items = b.items.map((it) => <li key={it}><Inline text={it} /></li>);
      return b.ordered ? <ol>{items}</ol> : <ul className="types-list">{items}</ul>;
    }
    case 'table':
      return (
        <table>
          {b.caption && <caption><Inline text={b.caption} /></caption>}
          <thead><tr>{b.head.map((h) => <th key={h} scope="col"><Inline text={h} /></th>)}</tr></thead>
          <tbody>
            {b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>)}
          </tbody>
        </table>
      );
    case 'note':
      return <p className="note"><Inline text={b.text} /></p>;
    case 'maxTip':
      return (
        <div className="tip">
          <MaxHead />
          <div><b className="t">{b.title ?? "Max's tip"}</b><Inline text={b.text} /></div>
        </div>
      );
    case 'warning':
      return (
        <div className="tip warn" role="note">
          <svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
            <circle cx="20" cy="20" r="19" fill="#FFE8E6" />
            <path d="M20 9 32 30H8z" fill="#FF5A5A" stroke="#B30912" strokeWidth="2" strokeLinejoin="round" />
            <path d="M20 16v7M20 26.5v.5" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <div><b className="t">{b.title ?? 'Safety first'}</b><Inline text={b.text} /></div>
        </div>
      );
    case 'formula':
      return <div className="formula">{b.formula}<small><Inline text={b.legend} /></small></div>;
    case 'tryCircuit':
      return (
        <>
          <NoScript text={b.text} />
          <Activity kind={b.kind} title={b.title} preset={b.preset} config={b.config} beats={b.beats} tone={ctx.tone} />
        </>
      );
    case 'colourCode':
      return (
        <>
          <NoScript text={b.text} />
          <Activity kind="Decoder" title={b.title} preset={b.mode === 'build' ? 'ringBuilder' : 'readBands'}
            config={b.mode === 'read' ? { example: b.example ?? 'r220' } : undefined} beats={b.mode === 'read' ? b.beats : undefined} tone={ctx.tone} />
        </>
      );
    case 'quiz':
      return <>{ctx.quiz}</>;
    case 'inApp':
      return <div className="inapp"><span><Inline text={b.text} /></span></div>;
    case 'appPreview':
      return <Phone b={b} ctx={ctx} />;
    case 'unitPath':
      return <UnitPath b={b} ctx={ctx} />;
  }
}

function Phone({ b, ctx }: { b: Extract<GuideBlock, { type: 'appPreview' }>; ctx: BlockContext }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="screen">
        <div className="bar"><span>🔥 1</span><span>⚡ XP</span><span>Lv 1</span></div>
        {ctx.app && <small>UNIVERSE {ctx.app.universe} OF 30</small>}
        <div className="w">{b.screen.label}</div>
        <Planet tone={ctx.tone} />
        <div className="t">{b.screen.lesson}</div>
        <span className="go">START</span>
      </div>
    </div>
  );
}

function UnitPath({ b, ctx, phone }: { b: Extract<GuideBlock, { type: 'unitPath' }>; ctx: BlockContext; phone?: Extract<GuideBlock, { type: 'appPreview' }> }) {
  return (
    <div className="rock">
      <div>
        {ctx.app && <span className="uni">Universe {ctx.app.universe} of 30</span>}
        <h3>{ctx.app?.name ?? 'Keep going'}</h3>
        <p style={{ color: 'var(--soft)', fontSize: 16.5, margin: 0 }}><Inline text={b.blurb} /></p>
        <ol className="track">
          {b.steps.map((s, i) => (
            <li key={s.title} className={i === 0 ? 'done' : i === 1 ? 'next' : undefined}>
              <span>{i === 0 ? '✓' : i + 1}</span>
              <div>{s.title}<small>{s.note}</small></div>
            </li>
          ))}
          <li><span>★</span><div>{b.project.title}<small>{b.project.note}</small></div></li>
        </ol>
        <a className="btn" href={startHref(ctx.slug, 'path')}>{phone?.title ?? 'Continue in the app'} →</a>
        {phone && <p style={{ fontSize: 13, color: 'var(--soft)', margin: '10px 0 0' }}><Inline text={phone.text} /></p>}
      </div>
      {phone && <Phone b={phone} ctx={ctx} />}
    </div>
  );
}

/** A section's blocks in order. A unitPath followed by an appPreview is drawn as one card, the phone beside the path. */
export function GuideBlocks({ blocks, ctx }: { blocks: GuideBlock[]; ctx: BlockContext }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    const n = blocks[i + 1];
    if (b.type === 'unitPath' && n?.type === 'appPreview') {
      out.push(<UnitPath key={i} b={b} ctx={ctx} phone={n} />);
      i++;
      continue;
    }
    out.push(<Block key={i} b={b} ctx={ctx} />);
  }
  return <>{out}</>;
}
