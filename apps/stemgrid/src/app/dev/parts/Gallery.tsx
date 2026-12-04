'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EXHIBITS, type Control, type Exhibit } from './exhibits';
import s from './gallery.module.css';

interface Stats { fps: number; triangles: number; geometries: number; textures: number; calls: number }

/* One renderer for the page, lit like Max's scenes (RoomEnvironment + neutral tone mapping). The chosen
   exhibit sits on a slow turntable; drag to orbit, scroll to zoom. */
export default function Gallery() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{ scene: THREE.Scene; camera: THREE.PerspectiveCamera; controls: OrbitControls } | null>(null);
  const exhibitRef = useRef<Exhibit | null>(null);
  const [current, setCurrent] = useState(EXHIBITS[0].id);
  const [controls, setControls] = useState<Control[]>([]);
  const [values, setValues] = useState<Record<string, string | number | boolean>>({});
  const [stats, setStats] = useState<Stats | null>(null);
  const [live, setLive] = useState<string[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment();
    const env = pmrem.fromScene(room, 0.04).texture; room.dispose(); pmrem.dispose();
    scene.environment = env;
    const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-60, 120, 80); scene.add(key);
    const camera = new THREE.PerspectiveCamera(30, 1, 1, 5000);
    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.autoRotate = true; controls.autoRotateSpeed = 0.6;
    controls.addEventListener('start', () => { controls.autoRotate = false; });
    sceneRef.current = { scene, camera, controls };

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize); ro.observe(canvas); resize();

    const clock = new THREE.Clock();
    let frames = 0, acc = 0, raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.1);
      exhibitRef.current?.update?.(dt);
      controls.update();
      renderer.render(scene, camera);
      frames++; acc += dt;
      if (acc >= 0.5) {
        const i = renderer.info;
        setStats({ fps: Math.round(frames / acc), triangles: i.render.triangles, calls: i.render.calls, geometries: i.memory.geometries, textures: i.memory.textures });
        setLive(exhibitRef.current?.readout?.() ?? []);
        frames = 0; acc = 0;
      }
    };
    tick();
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); controls.dispose();
      exhibitRef.current?.dispose(); exhibitRef.current = null;
      env.dispose(); renderer.dispose(); sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const ctx = sceneRef.current;
    if (!ctx) return;
    exhibitRef.current?.dispose();
    const def = EXHIBITS.find(e => e.id === current)!;
    const ex = def.create();
    exhibitRef.current = ex;
    ctx.scene.add(ex.object);
    const d = ex.size * 1.9;
    ctx.camera.position.set(d * 0.55, d * 0.62, d * 0.75);
    ctx.controls.target.set(0, 0, 0);
    ctx.controls.minDistance = ex.size * 0.25; ctx.controls.maxDistance = ex.size * 5;
    ctx.controls.autoRotate = true;
    ctx.controls.update();
    setControls(ex.controls);
    setValues(Object.fromEntries(ex.controls.filter(c => c.kind !== 'hold' && c.kind !== 'action').map(c => [c.id, (c as { value: string | number | boolean }).value])));
    return () => { ex.object.removeFromParent(); };
  }, [current]);

  const change = (id: string, value: string | number | boolean) => {
    setValues(v => ({ ...v, [id]: value }));
    exhibitRef.current?.onControl?.(id, value);
  };

  return (
    <div className={s.root}>
      <aside className={s.side}>
        <p className={s.title}>Parts gallery</p>
        <p className={s.sub}>Real parts, built in code. Dev only.</p>
        {(['Parts', 'Circuits'] as const).map(group => {
          const items = EXHIBITS.filter(e => e.group === group);
          if (!items.length) return null;
          return (
            <div key={group}>
              <div className={s.groupLabel}>{group}</div>
              {items.map(e => (
                <button key={e.id} className={`${s.item} ${e.id === current ? s.active : ''}`} onClick={() => setCurrent(e.id)}>{e.title}</button>
              ))}
            </div>
          );
        })}
      </aside>
      <main className={s.stage}>
        <canvas ref={canvasRef} className={s.canvas} />
        {controls.length > 0 && (
          <div className={s.panel}>
            {controls.map(c => {
              if (c.kind === 'select') return (
                <label key={c.id} className={s.control}>{c.label}
                  <select value={String(values[c.id] ?? c.value)} onChange={e => change(c.id, e.target.value)}>
                    {c.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </label>
              );
              if (c.kind === 'range') return (
                <label key={c.id} className={s.control}>{c.label}: {Number(values[c.id] ?? c.value).toFixed(2)}
                  <input type="range" min={c.min} max={c.max} step={c.step} value={Number(values[c.id] ?? c.value)} onChange={e => change(c.id, Number(e.target.value))} />
                </label>
              );
              if (c.kind === 'toggle') return (
                <label key={c.id} className={`${s.control} ${s.toggle}`}>{c.label}
                  <input type="checkbox" checked={Boolean(values[c.id] ?? c.value)} onChange={e => change(c.id, e.target.checked)} />
                </label>
              );
              if (c.kind === 'action') return (
                <button key={c.id} className={`${s.control} ${s.hold}`} onClick={() => change(c.id, true)}>{c.label}</button>
              );
              return (
                <button key={c.id} className={`${s.control} ${s.hold}`}
                  onPointerDown={() => change(c.id, true)} onPointerUp={() => change(c.id, false)} onPointerLeave={() => change(c.id, false)}>
                  {c.label}
                </button>
              );
            })}
          </div>
        )}
        {live.length > 0 && <div className={s.live}>{live.map((l, i) => <div key={i} className={l.startsWith('!') ? s.short : undefined}>{l.replace(/^!/, '')}</div>)}</div>}
        {stats && (
          <div className={s.readout}>
            {stats.fps} fps · {(stats.triangles / 1000).toFixed(1)}k triangles · {stats.calls} draw calls · {stats.geometries} geometries · {stats.textures} textures
          </div>
        )}
      </main>
    </div>
  );
}
