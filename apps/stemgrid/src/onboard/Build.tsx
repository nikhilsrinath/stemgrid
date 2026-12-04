'use client';

/* The first build, in 3D (bench-stage.js): drag the LED in, add the black wire, and the LED lights, run by the real
   circuit solver. Max stands on the board and talks the learner through it; the line changes with what they do.
   Once it works they can take the resistor out and watch the LED pop, then fix it. */

import { useEffect, useRef, useState } from 'react';
import { BUILD_LINES } from './content';
import { Say, useMax } from './Max';
import { sfx } from './sound';
import { loadOnboard, type Bench, type BenchEvent, type Mood } from './stage';
import { BottomBar, Button, Frame, TopBar } from './ui';
import o from './onboard.module.css';

type Line = { text: string; mood: Mood };

export default function Build({ progress, onDone, onExit }: { progress: number; onDone: () => void; onExit: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bench = useRef<Bench | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [line, setLine] = useState<Line>({ text: BUILD_LINES.intro, mood: 'curious' });
  const [phase, setPhase] = useState<'led' | 'wire' | 'lit' | 'popped' | 'fixed'>('led');
  const [talked, setTalked] = useState(false);
  const [ma, setMa] = useState(0);
  const [helpSoon, setHelpSoon] = useState(false);
  const { guide } = useMax();

  useEffect(() => {
    let dead = false;
    const on = (e: BenchEvent) => {
      const b = bench.current; if (!b) return;
      if (e === 'grab') { sfx.pick(); setLine({ text: BUILD_LINES.grab, mood: 'excited' }); }
      if (e === 'drop') { sfx.tap(); setLine({ text: BUILD_LINES.drop, mood: 'curious' }); }
      if (e === 'placed') { sfx.snap(); setPhase('wire'); setLine({ text: BUILD_LINES.placed, mood: 'happy' }); }
      if (e === 'wire-start') sfx.pick();
      if (e === 'wired') sfx.snap();
      if (e === 'lit') { sfx.hum(); setTimeout(() => sfx.fanfare(), 250); setPhase('lit'); b.jump('celebrating'); setLine({ text: BUILD_LINES.lit, mood: 'celebrating' }); }
      if (e === 'pop') { sfx.pop(); setPhase('popped'); b.hop(0.5, 'surprised'); setLine({ text: BUILD_LINES.pop, mood: 'surprised' }); }
      if (e === 'fixed') { sfx.snap(); setTimeout(() => sfx.right(), 120); setPhase('fixed'); setLine({ text: BUILD_LINES.fixed, mood: 'happy' }); }
    };
    loadOnboard().then(mod => {
      if (dead || !canvas.current) return;
      bench.current = mod.bench(canvas.current, { theme: 'orange', onEvent: on });
      const wait = () => { if (dead) return; if (bench.current?.ready) setReady(true); else requestAnimationFrame(wait); };
      wait();
    }).catch(() => { if (!dead) setFailed(true); });
    return () => { dead = true; bench.current?.destroy(); bench.current = null; };
  }, []);

  // Max on the board talks while his line types out
  useEffect(() => { bench.current?.mood(line.mood); bench.current?.say(line.text.length * 20); setTalked(false); }, [line, ready]);
  useEffect(() => { guide?.pause(true); }, [guide]);

  // the current reading, while it's lit
  useEffect(() => {
    if (phase !== 'lit' && phase !== 'fixed') return;
    const t = setInterval(() => setMa(bench.current?.reading.ma ?? 0), 250);
    return () => clearInterval(t);
  }, [phase]);

  // a "Show me" nudge if they're stuck
  useEffect(() => { setHelpSoon(false); const t = setTimeout(() => setHelpSoon(true), 9000); return () => clearTimeout(t); }, [phase]);

  const works = phase === 'lit' || phase === 'popped' || phase === 'fixed';
  return (
    <Frame wide top={<TopBar progress={works ? 1 : progress} onClose={onExit} />}
      bottom={
        <BottomBar left={!works && ready ? <Button kind={helpSoon ? 'blue' : 'outline'} onClick={() => bench.current?.auto()}>Show me</Button> : undefined}>
          <Button primary kind={works ? 'green' : 'primary'} disabled={!works || phase === 'popped'} onClick={onDone}>Continue</Button>
        </BottomBar>
      }>
      <div className={o.build}>
        <div className={o.buildSay}>
          <span className={o.buildAvatar} aria-hidden="true">Max</span>
          <Say key={line.text} text={line.text} tail="none" onDone={() => setTalked(true)}>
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
            aria-label="A breadboard with a 9 volt battery, a red wire and a resistor. Drag the red LED into the glowing holes, then join the two glowing holes with the black wire." />
          {!ready && !failed && <div className={o.benchLoading}><span className={o.spinner} />Getting the parts out…</div>}
          {failed && <div className={o.benchLoading}>The 3D bench couldn’t load. <button type="button" className={o.linkBtn} onClick={onDone}>Skip ahead</button></div>}
          {works && phase !== 'popped' && ma > 1 && (
            <div className={o.meter} aria-live="polite"><i aria-hidden="true">⚡</i>{ma.toFixed(1)} mA flowing</div>
          )}
          {phase === 'led' && ready && <div className={o.hint}><b>1</b> Drag the LED into the glowing holes</div>}
          {phase === 'wire' && <div className={o.hint}><b>2</b> Tap the two glowing holes to add the wire</div>}
        </div>
      </div>
    </Frame>
  );
}
