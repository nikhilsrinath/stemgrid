'use client';

/* The first build, in 3D (bench-stage.js): a simple circuit drawn flat on a board, with real 3D parts. The learner
   drags the battery, the resistor and the LED onto their spots on the loop, then flips the switch, and the LED
   lights, run by the real circuit solver. Max (the page's own, Max.tsx) stands beside his speech bubble, facing
   the learner: he talks them through it, his eyes follow the pointer, and he reacts to every move. Once it works they can flip the switch off and on, take the resistor out and watch the LED pop,
   then fix it. */

import { useEffect, useRef, useState } from 'react';
import { BUILD_LINES } from './content';
import { MaxSpot, Say, useMax } from './Max';
import { sfx } from './sound';
import { loadOnboard, type Bench, type BenchEvent, type BuildPart, type Mood } from './stage';
import { BottomBar, Button, Frame, TopBar } from './ui';
import o from './onboard.module.css';

type Line = { text: string; mood: Mood };
type Phase = 'place' | 'switch' | 'lit' | 'off' | 'popped' | 'fixed';
const PARTS: BuildPart[] = ['battery', 'resistor', 'led'];
const NAMES: Record<BuildPart, string> = { battery: 'battery', resistor: 'resistor', led: 'LED' };

export default function Build({ progress, onDone, onExit }: { progress: number; onDone: () => void; onExit: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bench = useRef<Bench | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [line, setLine] = useState<Line>({ text: BUILD_LINES.intro, mood: 'wave' });
  const [phase, setPhase] = useState<Phase>('place');
  const [placed, setPlaced] = useState<BuildPart[]>([]);
  const [worked, setWorked] = useState(false);
  const [talked, setTalked] = useState(false);
  const [ma, setMa] = useState(0);
  const [helpSoon, setHelpSoon] = useState(false);
  const { guide } = useMax();
  const max = useRef(guide); max.current = guide;
  const placedRef = useRef<BuildPart[]>([]);
  const phaseRef = useRef<Phase>('place'); phaseRef.current = phase;

  useEffect(() => {
    let dead = false;
    const say = (text: string, mood: Mood) => setLine({ text, mood });
    const on = (e: BenchEvent, detail?: string) => {
      const part = detail as BuildPart, m = max.current;
      if (e === 'grab') { sfx.pick(); say(BUILD_LINES.grab[part], 'excited'); }
      if (e === 'near') { sfx.tick(); m?.mood('love'); }
      if (e === 'drop') { sfx.tap(); say(BUILD_LINES.drop, 'curious'); }
      if (e === 'wrong') { sfx.wrong(); m?.hop(0.2); say(BUILD_LINES.wrong[part], 'thinking'); }
      if (e === 'placed') {
        sfx.snap(); setTimeout(() => sfx.click(), 60); m?.hop(0.35, 'happy');
        const now = [...placedRef.current, part]; placedRef.current = now; setPlaced(now);
        const next = PARTS.find(p => !now.includes(p));
        if (next) say(`${BUILD_LINES.placed[part]} ${BUILD_LINES.next[next]}`, 'happy');
      }
      if (e === 'ready') { sfx.right(); setPhase('switch'); say(BUILD_LINES.ready, 'present'); }
      if (e === 'switch') {
        sfx.click(); m?.hop(0.2);
        if (detail === 'off' && (phaseRef.current === 'lit' || phaseRef.current === 'fixed')) { setPhase('off'); say(BUILD_LINES.off, 'thinking'); }
        if (detail === 'on' && phaseRef.current === 'off') { setPhase('lit'); say(BUILD_LINES.on, 'happy'); }
      }
      if (e === 'lit') { sfx.hum(); setTimeout(() => sfx.fanfare(), 250); setWorked(true); setPhase('lit'); m?.jump('celebrating'); say(BUILD_LINES.lit, 'celebrating'); }
      if (e === 'pop') { sfx.pop(); setPhase('popped'); m?.hop(0.5); say(BUILD_LINES.pop, 'surprised'); }
      if (e === 'fixed') { sfx.snap(); setTimeout(() => sfx.right(), 120); setPhase('fixed'); m?.hop(0.4); say(BUILD_LINES.fixed, 'happy'); }
    };
    loadOnboard().then(mod => {
      if (dead || !canvas.current) return;
      bench.current = mod.bench(canvas.current, { theme: 'orange', onEvent: on });
      const wait = () => { if (dead) return; if (bench.current?.ready) setReady(true); else requestAnimationFrame(wait); };
      wait();
    }).catch(() => { if (!dead) setFailed(true); });
    return () => { dead = true; bench.current?.destroy(); bench.current = null; };
  }, []);

  useEffect(() => { setTalked(false); }, [line]);

  // the current reading, while it's lit
  useEffect(() => {
    if (phase !== 'lit' && phase !== 'fixed') return;
    const t = setInterval(() => setMa(bench.current?.reading.ma ?? 0), 250);
    return () => clearInterval(t);
  }, [phase]);

  // stuck: Max points at what's next, and "Show me" lights up
  useEffect(() => {
    setHelpSoon(false);
    if (phase !== 'place' && phase !== 'switch') return;
    const t = setTimeout(() => { setHelpSoon(true); bench.current?.nudge(); max.current?.hop(0.35, 'present'); }, 9000);
    return () => clearTimeout(t);
  }, [phase, placed.length]);

  const next = PARTS.find(p => !placed.includes(p));
  const hint = !ready ? null
    : phase === 'place' && next ? <><b>{placed.length + 1}</b>Drag the {NAMES[next]} onto its spot</>
    : phase === 'switch' ? <><b>4</b>Tap the switch to close the loop</>
    : phase === 'off' ? <><b className={o.hintSpark}>⚡</b>Tap the switch to turn it back on</>
    : null;
  return (
    <Frame wide top={<TopBar progress={worked ? 1 : progress} onClose={onExit} />}
      bottom={
        <BottomBar left={!worked && ready ? <Button kind={helpSoon ? 'blue' : 'outline'} onClick={() => bench.current?.auto()}>Show me</Button> : undefined}>
          <Button primary kind={worked ? 'green' : 'primary'} disabled={!worked || phase === 'popped'} onClick={onDone}>Continue</Button>
        </BottomBar>
      }>
      <div className={o.build}>
        <div className={o.buildSay}>
          <MaxSpot size={92} className={o.buildMax} />
          <Say key={line.text} text={line.text} mood={line.mood} tail="none" onDone={() => setTalked(true)}>
            {talked && phase === 'lit' && (
              <div className={o.sayActions}>
                <span>{BUILD_LINES.ask}</span>
                <Button kind="outline" onClick={() => { sfx.whoosh(); bench.current?.skip(); }}>Take the resistor out</Button>
              </div>
            )}
            {talked && phase === 'popped' && (
              <div className={o.sayActions}>
                <Button kind="blue" onClick={() => { sfx.whoosh(); bench.current?.fix(); }}>Fix it</Button>
              </div>
            )}
          </Say>
        </div>
        <div className={o.benchWrap} data-ready={ready || undefined}>
          <canvas ref={canvas} className={o.bench} role="img"
            aria-label="A circuit drawn as a loop on a board, with spots for a battery, a resistor and an LED, and a switch. Drag each part from the parts tray onto its spot, then tap the switch to light the LED." />
          {!ready && !failed && <div className={o.benchLoading}><span className={o.spinner} />Getting the parts out…</div>}
          {failed && <div className={o.benchLoading}>The 3D bench couldn’t load. <button type="button" className={o.linkBtn} onClick={onDone}>Skip ahead</button></div>}
          {ready && !worked && (
            <div className={o.bugs} aria-label={`${placed.length} of 3 parts placed`}>
              <span>Parts</span>
              {PARTS.map((p, i) => <i key={p} data-on={i < placed.length || undefined} aria-hidden="true" />)}
            </div>
          )}
          {(phase === 'lit' || phase === 'fixed') && ma > 1 && (
            <div className={o.meter} aria-live="polite"><i aria-hidden="true">⚡</i>{ma.toFixed(1)} mA flowing</div>
          )}
          {hint && <div key={`${phase}${placed.length}`} className={o.hint}>{hint}</div>}
        </div>
      </div>
    </Frame>
  );
}
