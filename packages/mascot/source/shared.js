// One WebGL renderer draws every scene on the page (seven contexts would be slow to set up, and phones allow few).
// Each scene gets a small stand-in for the renderer, and its picture is copied onto its own 2D canvas.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let gl = null, env = null, users = 0;
function start() {
  gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, canvas: document.createElement('canvas') });
  gl.setPixelRatio(1); gl.setSize(2, 2, false); gl.debug.checkShaderErrors = false;         // asking for errors would wait for the compiler
  gl.toneMapping = THREE.NeutralToneMapping; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
  const room = new RoomEnvironment(), pmrem = new THREE.PMREMGenerator(gl); env = pmrem.fromScene(room, 0.04).texture; room.dispose(); pmrem.dispose();
  gl.setScissorTest(true);
}
export function sharedRenderer(canvas) {
  if (!gl) start(); users++;
  const ctx = canvas.getContext('2d'); let ratio = 1, ready = false, gone = false, last = null;
  const api = {
    env,
    setPixelRatio(r) { ratio = r; },
    setSize(w, h) { const W = Math.round(w * ratio), H = Math.round(h * ratio); if (canvas.width !== W) canvas.width = W; if (canvas.height !== H) canvas.height = H; },
    render(scene, camera) {
      last = [scene, camera]; if (!ready || gone) return;
      const W = canvas.width, H = canvas.height, c = gl.domElement;
      if (c.width < W || c.height < H) gl.setSize(Math.max(c.width, W), Math.max(c.height, H), false);
      gl.setViewport(0, 0, W, H); gl.setScissor(0, 0, W, H); gl.render(scene, camera);
      ctx.clearRect(0, 0, W, H); ctx.drawImage(c, 0, c.height - H, W, H, 0, 0, W, H);
    },
    /* call once everything is in the scene: its programs are built in the background, and drawing starts when they are done */
    softStart(scene, camera) {
      const off = []; scene.traverse(o => { if (!o.visible) { off.push(o); o.visible = true; } });
      const job = gl.compileAsync(scene, camera); off.forEach(o => { o.visible = false; });
      const go = () => { if (gone) return; ready = true; if (last) api.render(...last); }; job.then(go, go);
    },
    get ready() { return ready; },
    dispose() { if (gone) return; gone = true; if (!--users) setTimeout(() => { if (!users && gl) { env.dispose(); gl.dispose(); gl = env = null; } }, 2000); },
  };
  return api;
}
