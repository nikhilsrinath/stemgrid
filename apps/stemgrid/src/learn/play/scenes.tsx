'use client';

/* The animated pictures that lessons teach with, named by id in the lesson data (lessons/types.ts SceneId), so one
   scene can serve many lessons. Each one is SVG, drawn in the universe's colours, and reports its task (open it,
   close the switch, follow a charge, find the + ends) through onTask(clean): clean is false if there was a wrong move.

   The physics they show is the real thing, and the opposite of the usual wrong ideas:
   - the wire is already full of charges; a battery pushes them round like a pump, it doesn't pour anything in
   - closing the loop starts every charge moving at the same moment, all the way round
   - charges are never used up: they come back to the battery. What the bulb takes is their energy, drawn as the
     charges dimming after the bulb
   - current is drawn the usual way, out of + and back into −
   With reduced motion the charges stand still, in the same colours, and tasks that need watching finish by themselves. */

import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { sfx } from '@/onboard/sound';
import type { PicId, SceneId, SceneProps } from '@stemgrid/course';
import { AA, MiniLoop, NineArt, PartSteps, Shades, press, reduced, type Task } from './kit';
import { Machines, PushLab, VOLT_PICS, VoltsBench } from './volts';
import { NineInside, STACK_PICS, StackBench } from './stack';
import { Drain, SAFETY_PICS, Short, ShortFind } from './safety';
import { Station, type GadgetId } from './station';
import { Gaps, OneWire, Tester, WIRE_PICS, WireCut } from './wire';
import { Colours, Paths, WIRE2_PICS, WireKit } from './wire2';
import { Canyon } from './canyon';
import { LED_PICS, LedHero, LedParts, LedSymbol, NeonCity } from './led';
import { CoolRace, LedHunt, LedLabel, SymbolBuild } from './led2';
import { FlipLab, LED3_PICS, LedClues, LedFix, LedFlipStory } from './led3';
import { ColourHill, ColourLab, LedRainbow, RgbMix } from './led4';
import { HoldBack, LED5_PICS, LedPop, PopLab, Rescue } from './led5';
import { BadgeBuild, BadgeKit, CityFix } from './led6';
import { RES_PICS } from './reskit';
import { FlipTest, ResistorHero, ResistorHunt, ResistorParts, ResistorSymbol, RockIntro } from './res1';
import { DimLab, DimmerTrio, KiloOhm, MatchGlow, PipeModel } from './res2';
import { Anywhere, Goldilocks, PopCheck, SafeLab } from './res3';
import { ColourLadder, DrawerSort, ReadBands, RingBuilder } from './res4';
import { Lighthouse, LighthouseBuild } from './res5';
import { Everywhere, GadgetRoom, PhoneCharge, PowerUp, TorchInside, VoltTease } from './basics1';
import p from './play.module.css';

/** A question answered in the scene itself: what's picked, whether it's been checked, and how to pick. */
export type Answer = { choice: number | null; status: 'answering' | 'right' | 'wrong'; right: number; onChoose: (i: number) => void };

/** `told` is how far a told scene (a teach step with beats) has got: 0 at the start, then one more per beat; it is
    undefined when the step has no beats. The parts scenes (cutaway, wireCut, ledParts) use it to walk through their
    parts one per Continue; without it they are tapped to explore. */
export function Scene({ id, props, onTask, answer, told }: { id: SceneId; props?: SceneProps; onTask?: Task; answer?: Answer; told?: number }) {
  const beat = told ?? 0;
  if (id === 'gadgetRoom') return <GadgetRoom onTask={onTask} />;
  if (id === 'everywhere') return <Everywhere onTask={onTask} />;
  if (id === 'torchInside') return <TorchInside beat={beat} />;
  if (id === 'phoneCharge') return <PhoneCharge onTask={onTask} />;
  if (id === 'powerUp') return <PowerUp onTask={onTask} />;
  if (id === 'voltTease') return <VoltTease onTask={onTask} />;
  if (id === 'cutaway') return <Cutaway still={!!props?.still} onTask={onTask} answer={answer} told={told} ends={{ plus: Number(props?.plus ?? 0), minus: Number(props?.minus ?? 1) }} />;
  if (id === 'loop') return <ChargeLoop startClosed={!!props?.closed} interactive={!!props?.interactive} tracer={!!props?.tracer} onTask={onTask} />;
  if (id === 'volts') return <VoltsBench set={String(props?.set ?? 'trio')} onTask={onTask} />;
  if (id === 'pushLab') return <PushLab nine={!!props?.nine} onTask={onTask} />;
  if (id === 'machines') return <Machines onTask={onTask} />;
  if (id === 'stack') return (
    <StackBench mode={String(props?.mode ?? 'add') as 'add' | 'flip' | 'build' | 'quiz'} start={String(props?.start ?? '')}
      slots={props?.slots != null ? Number(props.slots) : undefined} target={String(props?.target ?? 'robot') as GadgetId}
      nine={!!props?.nine} live={!!props?.live} onTask={onTask} answer={answer} />
  );
  if (id === 'nineInside') return <NineInside onTask={onTask} />;
  if (id === 'drain') return <Drain onTask={onTask} />;
  if (id === 'short') return <Short onTask={onTask} />;
  if (id === 'shortFind') return <ShortFind onTask={onTask} />;
  if (id === 'station') return <Station finale={!!props?.finale} onTask={onTask} />;
  if (id === 'terminals') return <Terminals onTask={onTask} />;
  if (id === 'wireCut') return <WireCut onTask={onTask} told={told} />;
  if (id === 'tester') return <Tester mode={props?.mode === 'fix' ? 'fix' : 'test'} onTask={onTask} />;
  if (id === 'oneWire') return <OneWire onTask={onTask} />;
  if (id === 'gaps') return <Gaps count={Number(props?.count ?? 3)} onTask={onTask} />;
  if (id === 'paths') return <Paths onTask={onTask} />;
  if (id === 'wireKit') return <WireKit onTask={onTask} />;
  if (id === 'colours') return <Colours still={!!props?.still} onTask={onTask} />;
  if (id === 'neonCity') return <NeonCity beat={beat} relit={!!props?.relit} />;
  if (id === 'ledHero') return <LedHero beat={beat} />;
  if (id === 'ledParts') return <LedParts flip={!!props?.flip} onTask={onTask} answer={answer} told={told} />;
  if (id === 'coolRace') return <CoolRace beat={beat} />;
  if (id === 'ledHunt') return <LedHunt onTask={onTask} />;
  if (id === 'ledSymbol') return <LedSymbol beat={beat} />;
  if (id === 'ledLabel') return <LedLabel onTask={onTask} />;
  if (id === 'symbolBuild') return <SymbolBuild onTask={onTask} />;
  if (id === 'ledFlip') return <LedFlipStory beat={beat} />;
  if (id === 'ledClues') return <LedClues beat={beat} />;
  if (id === 'flipLab') return <FlipLab onTask={onTask} />;
  if (id === 'ledFix') return <LedFix level={Number(props?.level ?? 1)} onTask={onTask} />;
  if (id === 'ledRainbow') return <LedRainbow beat={beat} />;
  if (id === 'colourHill') return <ColourHill beat={beat} />;
  if (id === 'rgbMix') return <RgbMix onTask={onTask} />;
  if (id === 'colourLab') return <ColourLab onTask={onTask} />;
  if (id === 'ledPop') return <LedPop beat={beat} />;
  if (id === 'holdBack') return <HoldBack beat={beat} />;
  if (id === 'popLab') return <PopLab onTask={onTask} />;
  if (id === 'rescue') return <Rescue onTask={onTask} />;
  if (id === 'badgeKit') return <BadgeKit beat={beat} />;
  if (id === 'badgeBuild') return <BadgeBuild onTask={onTask} />;
  if (id === 'cityFix') return <CityFix onTask={onTask} />;
  if (id === 'rockIntro') return <RockIntro beat={beat} />;
  if (id === 'resistorHero') return <ResistorHero beat={beat} />;
  if (id === 'resistorParts') return <ResistorParts onTask={onTask} told={told} />;
  if (id === 'resistorSymbol') return <ResistorSymbol beat={beat} />;
  if (id === 'flipTest') return <FlipTest onTask={onTask} />;
  if (id === 'resistorHunt') return <ResistorHunt onTask={onTask} />;
  if (id === 'dimmerTrio') return <DimmerTrio beat={beat} />;
  if (id === 'kiloOhm') return <KiloOhm beat={beat} />;
  if (id === 'pipeModel') return <PipeModel beat={beat} />;
  if (id === 'dimLab') return <DimLab onTask={onTask} />;
  if (id === 'matchGlow') return <MatchGlow onTask={onTask} />;
  if (id === 'goldilocks') return <Goldilocks beat={beat} />;
  if (id === 'anywhere') return <Anywhere beat={beat} />;
  if (id === 'safeLab') return <SafeLab onTask={onTask} />;
  if (id === 'popCheck') return <PopCheck onTask={onTask} />;
  if (id === 'colourLadder') return <ColourLadder beat={beat} />;
  if (id === 'readBands') return <ReadBands beat={beat} example={props?.example === 'r1k' ? 'r1k' : 'r220'} />;
  if (id === 'ringBuilder') return <RingBuilder onTask={onTask} />;
  if (id === 'drawerSort') return <DrawerSort onTask={onTask} />;
  if (id === 'lighthouse') return <Lighthouse beat={beat} relit={!!props?.relit} />;
  if (id === 'lighthouseBuild') return <LighthouseBuild light={props?.light === 'harbour' ? 'harbour' : 'tower'} onTask={onTask} />;
  if (id === 'canyon') return <Canyon level={Number(props?.level ?? 1)} beacon={!!props?.beacon} onTask={onTask} />;
  // every scene the course format lists (@stemgrid/course SCENES) must be drawn above: a new one fails the build here
  const missing: never = id;
  void missing;
  return null;
}

/** Tilts a picture a few degrees towards the pointer, so it feels like a thing you could pick up. */
function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: PointerEvent) => {
    const el = ref.current; if (!el || reduced() || e.pointerType !== 'mouse') return;
    const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    el.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`); el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty('--mx', (x * 2).toFixed(3));
  };
  const leave = () => { const el = ref.current; if (!el) return; ['--ry', '--rx', '--mx'].forEach(k => el.style.removeProperty(k)); };
  return { ref, onPointerMove: move, onPointerLeave: leave };
}

/* ---------------------------------------------------------------- an AA battery, cut open */
type PartId = 'minus' | 'chem1' | 'wall' | 'chem2' | 'plus';
const PARTS: { id: PartId; name: string; fact: string; at: [number, number]; tag: [number, number] }[] = [
  { id: 'minus', name: '− end', fact: 'The flat end. A metal pin joins it to chemical 2.', at: [66, 120], tag: [70, 40] },
  { id: 'chem1', name: 'Chemical 1', fact: 'On the outside. It holds half of the power.', at: [200, 93], tag: [200, 40] },
  { id: 'plus', name: '+ end', fact: 'The end with the bump.', at: [328, 120], tag: [330, 40] },
  { id: 'wall', name: 'Thin wall', fact: 'It keeps the two chemicals apart.', at: [136, 101], tag: [124, 204] },
  { id: 'chem2', name: 'Chemical 2', fact: 'In the middle. It holds the other half of the power.', at: [250, 131], tag: [268, 204] },
];
const BURST = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return [Math.cos(a) * (70 + (i % 3) * 22), Math.sin(a) * (44 + (i % 2) * 18)]; });
const SPARKS = [[110, 94], [160, 147], [222, 92], [276, 146], [130, 120], [178, 112], [214, 126], [258, 114], [292, 98]];

/** The order a told cutaway shows its parts in: beat 1 opens it, then one part per beat, then all of them. */
const TOLD_ORDER: PartId[] = ['chem1', 'chem2', 'wall', 'plus', 'minus'];

function Cutaway({ still, onTask, answer, ends, told }: { still: boolean; onTask?: Task; answer?: Answer; ends: { plus: number; minus: number }; told?: number }) {
  const id = useId().replace(/:/g, '');
  const [opened, setOpen] = useState(false);
  const [picked, setPick] = useState<PartId | null>(null);
  const telling = told !== undefined;
  const open = telling ? told >= 1 : opened;
  const pick = telling ? TOLD_ORDER[told - 2] ?? null : picked;
  const tilt = useTilt();
  useEffect(() => {
    if (!telling) return;
    if (told === 1) { sfx.whoosh(); const t = setTimeout(() => sfx.twinkle(), 700); return () => clearTimeout(t); }
    if (told >= 2) sfx.pick();
  }, [telling, told]);
  const tap = () => {
    if (still || open || telling) return;
    setOpen(true); sfx.whoosh(); setTimeout(() => sfx.twinkle(), 700);
    onTask?.(true);
  };
  const choose = (k: PartId) => { if (!open || telling) return; sfx.pick(); setPick(k === pick ? null : k); };
  const free = open && !telling;   // tapped to explore
  const part = (k: PartId) => ({
    ...(free ? press(() => choose(k)) : {}), 'aria-label': open ? PARTS.find(x => x.id === k)!.name : undefined,
    className: `${p.part} ${free ? p.tappable : ''} ${pick === k ? p.partOn : ''}`,
  });
  const body = 'M70 82H306V158H70A11 38 0 0 1 70 82Z';
  const now = PARTS.find(x => x.id === pick);
  // zoomed on the picked part: scale the battery up and slide that part most of the way to the middle
  const Z = 1.6, zoom = now ? { tx: 200 + (now.at[0] - 200) * .3 - Z * now.at[0], ty: 118 + (now.at[1] - 118) * .3 - Z * now.at[1] } : null;
  const view = (x: number, y: number): [number, number] => zoom ? [zoom.tx + Z * x, zoom.ty + Z * y] : [x, y];
  useEffect(() => {
    if (!pick) return;
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape') setPick(null); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [pick]);

  return (
    <div className={`${p.scene} ${p.stage}`} {...tilt}>
      <svg viewBox="0 0 400 236" className={`${p.svg} ${p.tilt} ${open ? p.isOpen : ''}`} data-pick={pick ?? undefined} role="img"
        aria-label={still ? 'An AA battery: one end is flat, the other has a small bump' : open ? 'Inside an AA battery: chemical 1 round the outside, a thin wall, chemical 2 in the middle, the − end and the + end' : 'A closed AA battery'}>
        <Shades id={id} />
        {/* the shell: one piece, drawn whole for the picture, or in two halves that fly apart when tapped */}
        <defs>
        <g id={`${id}shell`}>
          <ellipse cx="63" cy="120" rx="10" ry="32" fill={`url(#${id}st)`} />
          <path d={body} fill="#26357d" />
          <path d="M246 82H306V158H246Z" fill="var(--tone)" />
          <path d="M240 82h4v76h-4z" fill="#000" opacity=".18" />
          <text x="156" y="120" textAnchor="middle" className={p.batText}>AA</text>
          <text x="156" y="140" textAnchor="middle" className={p.batSmall}>1.5 V</text>
          <path d={body} fill={`url(#${id}sv)`} />
          <rect x="80" y="88" width="218" height="5" rx="2.5" fill="#fff" opacity=".5" className={p.glint} />
          <ellipse cx="306" cy="120" rx="11" ry="38" fill={`url(#${id}face)`} />
          <rect x="306" y="105" width="18" height="30" fill={`url(#${id}st)`} />
          <ellipse cx="324" cy="120" rx="4.5" ry="15" fill={`url(#${id}face)`} />
        </g>
        </defs>
        <clipPath id={`${id}top`}><rect x="0" y="0" width="400" height="121" /></clipPath>
        <clipPath id={`${id}bot`}><rect x="0" y="119.5" width="400" height="120" /></clipPath>

        <g className={p.zoom} style={{ transform: zoom ? `translate(${zoom.tx}px, ${zoom.ty}px) scale(${Z})` : 'none' }}>
        <ellipse cx="196" cy="196" rx="150" ry="11" className={p.ground} />
        <ellipse cx="196" cy="120" rx="190" ry="90" fill={`url(#${id}glow)`} className={p.aura} />

        <g className={p.floaty}>
          {/* the can and what's inside, cut along its length */}
          <g {...part('minus')}>
            <ellipse cx="63" cy="120" rx="10" ry="32" fill={`url(#${id}st)`} />
            <rect x="60" y="117" width="200" height="6" rx="3" fill={`url(#${id}br)`} />
          </g>
          <path d={body} fill={`url(#${id}st)`} />
          <g {...part('chem1')}>
            <rect x="78" y="89" width="222" height="62" rx="9" fill={`url(#${id}c1)`} />
            {[[96, 96], [150, 94], [204, 97], [262, 95], [110, 145], [172, 147], [236, 144], [288, 146], [84, 120]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2" fill="#7d72c9" />
            ))}
          </g>
          <g {...part('wall')}><rect x="90" y="99" width="200" height="42" rx="7" fill="#f3ead0" /></g>
          <g {...part('chem2')}>
            <rect x="94" y="103" width="192" height="34" rx="5" fill={`url(#${id}c2)`} />
            {[[112, 108], [146, 131], [190, 107], [232, 132], [270, 109]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" fill="#d6fff6" opacity=".8" />)}
          </g>
          <rect x="94" y="117" width="166" height="6" rx="3" fill={`url(#${id}br)`} pointerEvents="none" />
          {open && <g className={p.sparks}>{SPARKS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" style={{ animationDelay: `${(i * .37) % 2.2}s` }} />)}</g>}
          <path d={body} fill={`url(#${id}sv)`} opacity=".55" pointerEvents="none" />
          <g {...part('plus')}>
            <ellipse cx="306" cy="120" rx="11" ry="38" fill={`url(#${id}face)`} />
            <rect x="306" y="105" width="18" height="30" fill={`url(#${id}st)`} />
            <ellipse cx="324" cy="120" rx="4.5" ry="15" fill={`url(#${id}face)`} />
          </g>

          {still ? <use href={`#${id}shell`} /> : (
            <g className={`${p.shell} ${open ? p.shellOff : ''} ${open || telling ? '' : p.tappable}`} {...(open || telling ? {} : press(tap))} aria-label={open || telling ? undefined : 'Open the battery'}>
              <use href={`#${id}shell`} clipPath={`url(#${id}top)`} className={p.halfTop} />
              <use href={`#${id}shell`} clipPath={`url(#${id}bot)`} className={p.halfBot} />
            </g>
          )}

          {/* answering by tapping an end */}
          {answer && (['minus', 'plus'] as const).map(end => {
            const i = ends[end], done = answer.status !== 'answering';
            const st = !done ? (answer.choice === i ? p.endPickOn : '') : i === answer.right ? p.endPickRight : answer.choice === i ? p.endPickWrong : p.endPickOff;
            return (
              <g key={end} className={`${p.endPick} ${st}`} {...(done ? {} : press(() => answer.onChoose(i)))}
                aria-label={end === 'plus' ? 'The end with the bump' : 'The flat end'} aria-pressed={answer.choice === i}>
                <ellipse cx={end === 'plus' ? 316 : 64} cy="120" rx={end === 'plus' ? 26 : 22} ry="50" />
              </g>
            );
          })}
        </g>

        </g>

        {open && <g className={p.burst}>{BURST.map(([dx, dy], i) => <circle key={i} cx="196" cy="120" r={i % 3 ? 2.5 : 4} style={{ ['--dx' as string]: `${dx}px`, ['--dy' as string]: `${dy}px` }} />)}</g>}

        {now && telling && <circle key={now.id} cx={view(...now.at)[0]} cy={view(...now.at)[1]} r="13" className={p.spot} style={{ animationDelay: '.6s' }} />}
        {open && (!telling || told >= 2) && PARTS.map((l, i) => {
          const w = l.name.length * 7.4 + 22, up = l.tag[1] < 120, edge = l.tag[1] + (up ? 12 : -12);
          return (
            <g key={l.id} className={`${p.label} ${pick === l.id ? p.labelOn : ''}`} style={{ ['--d' as string]: telling && pick ? 0 : i }}
              {...(telling ? {} : press(() => choose(l.id)))} aria-label={`${l.name}: ${l.fact}`}>
              {/* the leader follows the part: redrawn where the zoom puts it, and faded in once the zoom has settled */}
              <g key={pick ?? '-'} className={p.lead}>
                <path d={`M${view(...l.at).join(' ')}L${l.tag[0]} ${edge}`} />
                <circle cx={view(...l.at)[0]} cy={view(...l.at)[1]} r="3.5" className={p.hot} />
              </g>
              <rect x={l.tag[0] - w / 2} y={l.tag[1] - 12} width={w} height="24" rx="12" />
              <text x={l.tag[0]} y={l.tag[1] + 4.5} textAnchor="middle">{l.name}</text>
            </g>
          );
        })}
      </svg>
      {!still && telling && (
        <div className={p.caption}>
          {open ? <PartSteps names={TOLD_ORDER.map(k => PARTS.find(x => x.id === k)!.name)} at={Math.min(told - 2, TOLD_ORDER.length)} />
            : <p className={p.factHint}>What’s inside?</p>}
        </div>
      )}
      {!still && !telling && (
        <div className={p.caption} aria-live="polite">
          {!open ? <button type="button" className={p.cue} onClick={tap}>Tap to open</button>
            : now ? (
              <div key={now.id} className={p.factRow}>
                <p className={p.fact}><b>{now.name}</b>{now.fact}</p>
                <button type="button" className={p.zoomOut} onClick={() => { sfx.pick(); setPick(null); }}>See all parts</button>
              </div>
            )
            : <p className={p.factHint}>Tap a part to look closer</p>}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- a battery, a switch and a bulb in a loop */
const LOOP = 'M50 92V58Q50 40 68 40H292Q310 40 310 58V182Q310 200 292 200H68Q50 200 50 182V92';
const N = 26;          // charges drawn
const SPEED = 120;     // px a second, when the loop is closed

function ChargeLoop({ startClosed, interactive, tracer, onTask }: { startClosed: boolean; interactive: boolean; tracer: boolean; onTask?: Task }) {
  const [closed, setClosed] = useState(startClosed);
  const id = useId().replace(/:/g, '');
  const path = useRef<SVGPathElement>(null), glow = useRef<SVGCircleElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const closedNow = useRef(closed); closedNow.current = closed;
  const task = useRef(onTask); task.current = onTask;
  const told = useRef(false);
  const tell = () => { if (!told.current) { told.current = true; task.current?.(true); } };

  useEffect(() => {
    const el = path.current; if (!el) return;
    const L = el.getTotalLength();
    const near = (x: number, y: number) => {
      let best = 0, d = Infinity;
      for (let s = 0; s < L; s += 2) { const q = el.getPointAtLength(s), e = (q.x - x) ** 2 + (q.y - y) ** 2; if (e < d) { d = e; best = s; } }
      return best;
    };
    const sBulb = near(310, 120), sIn = near(50, 150);       // the bulb, and where the loop goes back into the battery
    const still = reduced();
    let off = 0, v = 0, went = 0, last = performance.now(), raf = 0;
    const draw = () => {
      const on = closedNow.current;
      for (let i = 0; i < N; i++) {
        const c = dots.current[i]; if (!c) continue;
        const s = (off + (i * L) / N) % L, q = el.getPointAtLength(s);
        c.setAttribute('cx', q.x.toFixed(1)); c.setAttribute('cy', q.y.toFixed(1));
        const inGap = !on && q.y < 46 && q.x > 161 && q.x < 199;
        c.style.opacity = s > sIn || inGap ? '0' : '1';
        // full of energy out of +, dimmer once they've given it to the bulb; grey while nothing flows
        c.style.fill = !on ? '#8f88b8' : s < sBulb ? '#ffd54a' : '#a07a3a';
      }
      if (glow.current) glow.current.style.opacity = String(on ? (still ? 1 : Math.min(1, v / SPEED)) : 0);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const target = closedNow.current && !still ? SPEED : 0;
      v += (target - v) * Math.min(1, dt * 14);           // every charge speeds up together, in about a quarter second
      if (target === 0 && v < 0.5) v = 0;
      off = (off + v * dt) % L;
      if (tracer && closedNow.current) { went += v * dt; if (went >= L) tell(); }
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t = still && tracer ? setTimeout(tell, 1200) : 0;
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [tracer]);   // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = () => {
    if (!interactive) return;
    const c = !closed; setClosed(c);
    if (c) { sfx.click(); setTimeout(() => sfx.hum(), 90); tell(); } else sfx.unclick();
  };

  return (
    <div className={p.scene}>
      <svg viewBox="0 0 360 230" className={p.svg} role="img"
        aria-label={closed ? 'The loop is closed: every charge moves round together and the bulb is lit' : 'The loop is open: the charges sit still and the bulb is off'}>
        <Shades id={id} />
        <defs>
          <mask id={`${id}m`}>
            <rect width="360" height="230" fill="#fff" />
            {!closed && <rect x="163" y="30" width="34" height="20" fill="#000" />}
          </mask>
          <radialGradient id={`${id}g`}>
            <stop offset=".2" stopColor="#ffe27a" stopOpacity=".95" />
            <stop offset="1" stopColor="#ffb020" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path ref={path} d={LOOP} className={p.wire} mask={`url(#${id}m)`} />
        <circle ref={glow} cx="310" cy="120" r="56" fill={`url(#${id}g)`} className={p.glow} style={{ opacity: 0 }} />

        {Array.from({ length: N }, (_, i) => (
          <circle key={i} ref={c => { dots.current[i] = c; }} r={tracer && i === 0 ? 6.5 : 4.2}
            className={tracer && i === 0 ? p.tracer : p.dot} cx="50" cy="92" />
        ))}

        {/* the switch: a lever from its pivot to the far contact */}
        <circle cx="162" cy="40" r="5" className={p.contact} />
        <circle cx="198" cy="40" r="5" className={p.contact} />
        <g className={`${p.lever} ${interactive ? p.tappable : ''}`} style={{ transform: closed ? 'none' : 'rotate(-32deg)' }}
          {...(interactive ? press(toggle) : {})} aria-label={interactive ? (closed ? 'Open the switch' : 'Close the switch') : undefined}>
          <rect x="140" y="10" width="80" height="50" fill="transparent" />
          <path d="M162 40H200" />
        </g>
        {interactive && !closed && <circle cx="186" cy="36" r="24" className={p.pulse} />}
        <text x="180" y="72" textAnchor="middle" className={p.tag}>switch</text>

        {/* the bulb */}
        <circle cx="310" cy="120" r="20" className={`${p.bulb} ${closed ? p.bulbOn : ''}`} />
        <path d="M301 128l4-14 4 10 4-10 4 14" className={`${p.filament} ${closed ? p.filamentOn : ''}`} />
        <circle cx="310" cy="120" r="20" fill={`url(#${id}sv)`} opacity=".7" pointerEvents="none" />
        <ellipse cx="302" cy="110" rx="6" ry="4" fill="#fff" opacity=".45" transform="rotate(-30 302 110)" pointerEvents="none" />
        <text x="282" y="124" textAnchor="end" className={p.tag}>bulb</text>

        {/* the battery: + at the top */}
        <g transform="translate(50 0) rotate(-90)"><AA id={id} x0={-150} len={60} r={18} /></g>
        <g className={`${p.pump} ${closed ? p.pumpOn : ''}`}>
          <path d="M42 140l8-6 8 6" /><path d="M42 128l8-6 8 6" />
        </g>
        <text x="76" y="102" className={p.sign}>+</text>
        <text x="76" y="150" className={p.sign}>−</text>
        <text x="78" y="126" className={p.tag}>battery</text>
      </svg>
      {interactive && (
        <button type="button" className={p.cue} onClick={toggle}>{closed ? 'Open the switch' : 'Close the switch'}</button>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- find the + end */
type BatId = 'aa' | 'up' | 'nine';
const BATS: { id: BatId; name: string; hint: string }[] = [
  { id: 'aa', name: 'AA', hint: 'That’s the − end. On an AA, + is the end with the bump.' },
  { id: 'up', name: 'AA, standing up', hint: 'That’s the − end. The bump can be at the bottom!' },
  { id: 'nine', name: '9 V', hint: 'That’s the − snap. On a 9 V, + is the small round one.' },
];

function Terminals({ onTask }: { onTask?: Task }) {
  const [found, setFound] = useState<Set<BatId>>(new Set());
  const [bad, setBad] = useState<{ id: BatId; end: 'plus' | 'minus' } | null>(null);
  const [hint, setHint] = useState('');
  const wrongs = useRef(0);
  const id = useId().replace(/:/g, '');

  const tap = (id: BatId, end: 'plus' | 'minus') => {
    if (found.has(id)) return;
    if (end === 'plus') {
      sfx.snap(); setTimeout(() => sfx.match(), 60); setHint('');
      const next = new Set(found).add(id); setFound(next);
      if (next.size === BATS.length) setTimeout(() => onTask?.(wrongs.current === 0), 450);
    } else {
      sfx.wrong(); wrongs.current += 1; setBad({ id, end });
      setHint(BATS.find(b => b.id === id)!.hint);
      setTimeout(() => setBad(null), 600);
    }
  };
  const end = (id: BatId, which: 'plus' | 'minus', label: string) => ({
    ...press(() => tap(id, which)),
    // a "find it" task: the hand shows the next battery's + only once the learner is stuck
    ...(which === 'plus' && BATS.find(b => !found.has(b.id))?.id === id ? { 'data-hint': '', 'data-hint-late': '' } : {}),
    'aria-label': found.has(id) ? `${label}: ${which === 'plus' ? '+' : '−'}` : `${BATS.find(b => b.id === id)!.name}: ${label}`,
    className: `${p.end} ${found.has(id) ? (which === 'plus' ? p.endPlus : p.endMinus) : ''} ${bad?.id === id && bad.end === which ? p.endBad : ''}`,
  });
  const badge = (id: BatId, x: number, y: number, sign: '+' | '−') => found.has(id) && (
    <g className={`${p.badge} ${sign === '+' ? p.badgePlus : ''}`}><circle cx={x} cy={y} r="11" /><text x={x} y={y + 5} textAnchor="middle">{sign}</text></g>
  );

  return (
    <div className={p.scene}>
      <div className={p.bats}>
        <figure className={`${p.bat} ${found.has('aa') ? p.batDone : ''}`}>
          <svg viewBox="0 0 170 100" className={p.svg}>
            <Shades id={`${id}a`} />
            <ellipse cx="82" cy="82" rx="60" ry="5" className={p.groundStill} />
            <g transform="translate(0 50)"><AA id={`${id}a`} x0={22} len={112} r={17} /></g>
            <g {...end('aa', 'minus', 'the flat end')}><rect x="2" y="20" width="44" height="60" rx="12" /></g>
            <g {...end('aa', 'plus', 'the end with the bump')}><rect x="112" y="20" width="50" height="60" rx="12" /></g>
            {badge('aa', 20, 18, '−')}{badge('aa', 142, 18, '+')}
          </svg>
          <figcaption>{BATS[0].name}</figcaption>
        </figure>
        <figure className={`${p.bat} ${found.has('up') ? p.batDone : ''}`}>
          <svg viewBox="0 0 100 170" className={p.svg}>
            <Shades id={`${id}b`} />
            <ellipse cx="50" cy="150" rx="22" ry="4" className={p.groundStill} />
            <g transform="translate(50 0) rotate(90)"><AA id={`${id}b`} x0={22} len={112} r={17} /></g>
            <g {...end('up', 'minus', 'the flat end, at the top')}><rect x="20" y="2" width="60" height="44" rx="12" /></g>
            <g {...end('up', 'plus', 'the end with the bump, at the bottom')}><rect x="20" y="112" width="60" height="50" rx="12" /></g>
            {badge('up', 84, 20, '−')}{badge('up', 84, 140, '+')}
          </svg>
          <figcaption>{BATS[1].name}</figcaption>
        </figure>
        <figure className={`${p.bat} ${found.has('nine') ? p.batDone : ''}`}>
          <svg viewBox="0 0 170 130" className={p.svg}>
            <Shades id={`${id}c`} />
            <ellipse cx="90" cy="124" rx="58" ry="5" className={p.groundStill} />
            <NineArt id={`${id}c`} />
            <g {...end('nine', 'plus', 'the small round snap')}><circle cx="62" cy="31" r="19" /></g>
            <g {...end('nine', 'minus', 'the big six-sided snap')}><circle cx="107" cy="30" r="21" /></g>
            {badge('nine', 40, 14, '+')}{badge('nine', 136, 12, '−')}
          </svg>
          <figcaption>{BATS[2].name}</figcaption>
        </figure>
      </div>
      <p className={p.hintText} role="status" aria-live="polite">{hint}</p>
    </div>
  );
}

/* ---------------------------------------------------------------- little pictures for check options */
const NEAR = new Set([0, 1, 10, 11]), AT_BULB = new Set([4, 5, 6, 7]);

const PICS: Record<PicId, () => React.ReactNode> = {
  ...VOLT_PICS,
  ...STACK_PICS,
  ...SAFETY_PICS,
  ...WIRE_PICS,
  ...WIRE2_PICS,
  ...LED_PICS,
  ...LED3_PICS,
  ...LED5_PICS,
  ...RES_PICS,
  pump: () => (
    <MiniLoop lit gold={() => true}>
      <path d="M50 12l8 8-8 8M80 84l-8-8 8-8" className={p.miniArrow} />
    </MiniLoop>
  ),
  pour: () => (
    <>
      <path d="M40 78H124" className={p.miniWireEmpty} />
      <g transform="rotate(-50 34 36)">
        <rect x="22" y="22" width="20" height="30" rx="4" fill="#26357d" />
        <rect x="22" y="22" width="20" height="9" rx="3" fill="var(--tone)" />
        <rect x="27" y="18" width="10" height="5" rx="1.5" fill="#c5cad6" />
      </g>
      {[0, 1, 2].map(i => <circle key={i} cx="50" cy="40" r="3.2" className={p.miniDrop} style={{ ['--i' as string]: i }} />)}
      <circle cx="122" cy="62" r="9" className={p.miniBulb} />
    </>
  ),
  shine: () => (
    <>
      <circle cx="70" cy="48" r="34" fill="url(#miniGlow)" className={p.miniPulse} />
      <rect x="58" y="30" width="24" height="38" rx="5" fill="#26357d" />
      <rect x="58" y="30" width="24" height="11" rx="4" fill="var(--tone)" />
      <rect x="65" y="25" width="10" height="6" rx="1.5" fill="#c5cad6" />
      <g className={p.miniRays}>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} d="M70 10v8" transform={`rotate(${a} 70 48)`} />)}</g>
    </>
  ),
  near: () => <MiniLoop gold={i => NEAR.has(i)} />,
  all: () => <MiniLoop lit gold={() => true} />,
  atBulb: () => <MiniLoop gold={i => AT_BULB.has(i)} />,
  gone: () => (
    <MiniLoop lit gold={() => true} after="gone">
      {[[100, 82], [108, 86], [92, 86]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.6" className={p.miniPuff} style={{ ['--i' as string]: i }} />)}
    </MiniLoop>
  ),
  back: () => (
    <MiniLoop lit gold={() => true} after="dim">
      <path d="M62 84l-8-8 8-8" className={p.miniArrow} />
    </MiniLoop>
  ),
};

/** One check option's picture. */
export function Pic({ id }: { id: PicId }) {
  return (
    <svg viewBox="0 0 140 96" className={p.mini} aria-hidden="true">
      <defs>
        <radialGradient id="miniGlow"><stop offset="0" stopColor="#ffe27a" stopOpacity=".9" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" /></radialGradient>
        <linearGradient id="miniSheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".25" /><stop offset=".3" stopColor="#fff" stopOpacity=".35" /><stop offset="1" stopColor="#000" stopOpacity=".4" />
        </linearGradient>
      </defs>
      {PICS[id]()}
    </svg>
  );
}
