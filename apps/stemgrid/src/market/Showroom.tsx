'use client';

/* An item on its display stand. It shows the item's picture straight away, and when the item has a 3D model
   (models.ts) the live figure takes its place: it faces you and stays still (no spinning on its own), can be turned
   by dragging (or the arrow keys), easing back to the front when let go, and
   can strike a pose. The 3D is framed exactly like the pictures in public/market (same camera, same crop), so the
   swap from picture to model doesn't jump. It only draws while it is on screen. */

import { useEffect, useRef, useState } from 'react';
import type { Item } from './catalog';
import { MODELS } from './models';
import m from './market.module.css';

// the pictures are a 830px square cut from a 1024px render at (102, 108): the canvas is that render, placed to match
const FULL = 1024 / 830, LEFT = -102 / 830, TOP = -108 / 830;

export default function Showroom({ item, pose = 'idle', picture, className = '', onLive }: {
  item: Item; pose?: string; picture?: string; className?: string; onLive?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const poseRef = useRef(pose);
  const api = useRef<{ pose(id: string): void } | null>(null);
  const [live, setLive] = useState(false);
  const liveRef = useRef(onLive);
  useEffect(() => { liveRef.current = onLive; });

  useEffect(() => { poseRef.current = pose; api.current?.pose(pose); }, [pose]);

  useEffect(() => {
    const load = item.model ? MODELS[item.model]?.load : undefined;
    const el = box.current, cv = canvas.current;
    if (!load || !el || !cv) return;
    let stop = false, cleanup = () => {};

    (async () => {
      const [THREE, { RoomEnvironment }, make] = await Promise.all([
        import('three'), import('three/addons/environments/RoomEnvironment.js'), load(),
      ]);
      if (stop) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch { return; }
      renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.08;

      // the same soft studio light the pictures were rendered in (packages/characters/source/viewer.js)
      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
      scene.add(new THREE.HemisphereLight('#ffffff', '#c9c3cf', 0.9));
      const key = new THREE.DirectionalLight('#fff6ee', 2.3); key.position.set(-2.2, 5.5, 4.2); scene.add(key);
      const fill = new THREE.DirectionalLight('#dfe8ff', 0.7); fill.position.set(3.5, 2.5, 3); scene.add(fill);
      const rim = new THREE.DirectionalLight('#ffffff', 1.6); rim.position.set(1.5, 4, -4.5); scene.add(rim);

      const fig = make(); scene.add(fig.object);
      const size = new THREE.Vector2(1, 1);
      // play a couple of seconds at once, so the figure is already in its pose (as in the picture) when it appears
      const settle = () => { for (let i = 0; i < 120; i++) fig.update(1 / 60, size); };
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      fig.pose(poseRef.current); settle();
      // with reduced motion the figure doesn't move on its own, so a new pose is struck at once
      api.current = { pose(id) { fig.pose(id); if (calm) settle(); } };
      const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 60);
      cam.position.set(1.6, 2.1, 8.6); cam.lookAt(0, 1.5, 0);

      const fit = () => {
        const w = el.clientWidth * FULL;
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, w, false);
        Object.assign(cv.style, { width: `${w}px`, height: `${w}px`, left: `${el.clientWidth * LEFT}px`, top: `${el.clientWidth * TOP}px` });
      };
      fit();
      const ro = new ResizeObserver(fit); ro.observe(el);

      // turning: a slow spin on its own, a flick from a drag, the arrow keys
      let angle = 0, spin = 0, drag: { x: number; t: number } | null = null;
      const down = (e: PointerEvent) => { drag = { x: e.clientX, t: performance.now() }; el.setPointerCapture(e.pointerId); };
      const move = (e: PointerEvent) => {
        if (!drag) return;
        const dx = e.clientX - drag.x, now = performance.now();
        angle += dx * 0.012; spin = (dx * 0.012) / Math.max(0.016, (now - drag.t) / 1000);
        drag = { x: e.clientX, t: now };
      };
      const up = () => { drag = null; };
      const keys = (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); spin += e.key === 'ArrowLeft' ? -3 : 3; }
      };
      el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('keydown', keys);

      // draw only while on screen and the tab is showing
      let seen = true;
      const io = new IntersectionObserver(([en]) => { seen = en.isIntersecting; }); io.observe(el);
      const timer = new THREE.Timer();
      renderer.setAnimationLoop(() => {
        timer.update();
        if (!seen || document.hidden) return;
        const dt = Math.min(timer.getDelta(), 0.05);
        // no turning on its own (owner's request): a drag or a flick turns it, then it eases back to face you
        if (!drag) {
          spin *= Math.exp(-dt * 2.5);
          angle += spin * dt;
          if (Math.abs(spin) < 0.6) {
            const front = Math.round(angle / (Math.PI * 2)) * Math.PI * 2;
            angle += (front - angle) * (1 - Math.exp(-dt * 3));
          }
        }
        fig.object.rotation.y = angle;
        fig.update(calm ? 0 : dt, renderer.getDrawingBufferSize(size));
        renderer.render(scene, cam);
      });
      setLive(true); liveRef.current?.();

      cleanup = () => {
        renderer.setAnimationLoop(null); ro.disconnect(); io.disconnect();
        el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('keydown', keys);
        scene.traverse(o => {
          const mesh = o as { geometry?: { dispose(): void }; material?: { dispose(): void } | { dispose(): void }[] };
          mesh.geometry?.dispose();
          for (const mat of ([] as { dispose(): void }[]).concat(mesh.material ?? [])) mat.dispose();
        });
        scene.environment?.dispose(); pmrem.dispose(); renderer.dispose();
        api.current = null;
      };
    })();

    return () => { stop = true; cleanup(); };
  }, [item.model]);

  return (
    <div ref={box} className={`${m.showroom} ${live ? m.showroomLive : ''} ${className}`}
      tabIndex={item.model ? 0 : undefined} aria-label={item.model ? `${item.name}: drag to turn` : undefined}
      role={item.model ? 'img' : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={picture ?? item.art} alt={item.model ? '' : item.name} className={m.showroomPic} draggable={false} />
      {item.model && <canvas ref={canvas} className={m.showroomGl} aria-hidden="true" />}
    </div>
  );
}
