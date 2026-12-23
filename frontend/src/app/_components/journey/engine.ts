/**
 * Godigitify Journey Engine — v3 "From nothing to something extraordinary"
 * --------------------------------------------------------------------------
 * ONE scene, ONE camera, ONE renderer, ONE timeline (scroll progress 0..1).
 *
 *  VERTICAL (0 → .44)   seed → structure → intelligence → engineering → assembly
 *  TRANSIT  (.44 → .52) the assembled product slides right; the camera follows;
 *                       a light "product world" enters from the right edge
 *  HORIZONTAL (.52 → .87) camera trucks along +x through the product world:
 *                       platform (x=22) → website (38) → mobile (53) → AI (67)
 *  FINALE   (.87 → 1)   pull back over the whole ecosystem, dark, CTA
 *
 * Framework-free: React creates the canvas, feeds progress/pointer, and pins
 * DOM copy to world anchors through `project()`.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { blueprintTexture, dashboardTexture, dotTexture, mobileTexture, websiteTexture } from "./textures";
import {
  C,
  aiChip,
  assistantTexture,
  browserWindow,
  canvasTexture,
  codeTexture,
  database,
  driverAppTexture,
  edgeFadeTexture,
  glow,
  insightTexture,
  laptop,
  phone,
  phys,
  radialTexture,
  screenMat,
  serverRack,
  tablet,
  tile,
  tubeAlong,
} from "./models";
import { FINALE_NODES, darknessAt } from "./journeyData";
import { fitBox, freeArea, type Box, type StageLayout } from "../../../lib/stageFit";
import { MAX_DPR, MIN_DPR, setTextureScale } from "./quality";

/* --------------------------------- math --------------------------------- */
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const ease = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};
const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
const range = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const win = (p: number, a0: number, a1: number, b0: number, b1: number) => smooth(range(p, a0, a1)) * (1 - smooth(range(p, b0, b1)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** a product steps back once the next one is on stage, and returns for the finale */
const onStage = (p: number, leave: number) => Math.max(1 - smooth(range(p, leave, leave + 0.022)), smooth(range(p, 0.872, 0.9)));

/* ----------------------------- world layout ----------------------------- */
export const WORLD = {
  platform: new THREE.Vector3(22, 0.6, 0),
  website: new THREE.Vector3(38, 0.6, -1),
  mobile: new THREE.Vector3(53, 0.3, 0),
  ai: new THREE.Vector3(67, 0.6, 0),
  floorY: -2.6,
};

/* ------------------------------ camera keys ----------------------------- */
// [progress, pos xyz, target xyz]: the viewing angle and the closest distance.
// layoutCamera() backs off from here until the subject fits the free screen area.
type Key = [number, number, number, number, number, number, number];
/** key as used on this screen: progress, pos, target, frame shift x/y, distance factor */
type FittedKey = [number, number, number, number, number, number, number, number, number, number];
const KEYS: Key[] = [
  [0.0, 0, 0.6, 12, 0, 1.3, 0],
  [0.05, 0, 0.6, 9.5, 0, 0.9, 0],
  [0.1, 2.5, 3.2, 10, 0, 0, 0],
  [0.16, -1.5, 2.6, 10.5, 0, 0.2, 0],
  [0.2, -4, 1.4, 12, 0, 0.3, 0],
  [0.25, -1, 1.0, 13, 0, 0.3, 0],
  [0.3, 4.5, 2.4, 12.5, 0, -0.2, 0],
  [0.345, 2.5, 1.8, 12.5, 0, 0, 0],
  [0.39, 0, 1.2, 11.5, 0, 0.8, 0],
  [0.44, 0, 0.9, 10.5, 0, 1.0, 0],
  [0.515, 21, 0.8, 11.4, 21.6, 0.6, 0],
  [0.565, 23.2, 1.6, 12.4, 22.8, 0.6, 0],
  [0.605, 25.4, 1.3, 12.2, 24.4, 0.6, 0],
  [0.65, 36.6, 1.1, 10.8, 37.6, 0.6, -1],
  [0.69, 39.2, 1.6, 10.2, 38.8, 0.6, -1],
  [0.735, 51.6, 1.2, 11.6, 52.6, 0.3, 0],
  [0.775, 54.2, 1.7, 11.2, 53.8, 0.3, 0],
  [0.82, 65.8, 1.1, 13.8, 66.6, -0.1, 0],
  [0.86, 68.2, 1.5, 13.4, 67.6, -0.1, 0],
  [0.935, 77, 3.4, 23, 54, 0.6, 0],
  [0.975, 79, 4.2, 31, 50, 1.2, 0],
  [1.0, 80, 4.4, 33, 49, 1.3, 0],
];

/** the insight cards must not slide under the panel between them */
const aiSpread = (k: number) => Math.max(k, 0.76);
/** which chapter's copy each key has to keep clear of */
const KEY_CHAPTER = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 9];
/**
 * What must be fully visible at each key. `k` is the sideways spread (1 = wide
 * screens; narrow ones pull side-by-side objects together so they stay large).
 */
const subjects = (k: number): Box[] => {
  const seed: Box = [0, 0, 0, 2.3, 1.9, 1];
  const lattice: Box = [0, 0.1, 0, 2.9, 2.4, 1.7];
  const neural: Box = [0, 0, 0, 4.4, 2.5, 2];
  const eng: Box = [0, -0.2, 0, 4.4 * k + 0.5, 2.7, 1.2];
  const product: Box = [0, 0.75, 0, 3.4, 2.45, 0.1];
  const platform: Box = [22, 0.75, 0.5, 3.4, 2.45, 0.6];
  const site: Box = [38, 0.75, -1, 3.4, 2.45, 0.2];
  const l = -3 * k - 0.75, r = 3.4 * k + 1.65;
  const devices: Box = [53 + (l + r) / 2, 0.15, 0, (r - l) / 2, 1.9, 0.6];
  const ai: Box = [67, -0.05, 0.6, 3.15 * aiSpread(k) + 1.05, 2.65, 0.9];
  const row: Box = [45, 0.1, 0.5, 26, 2.7, 1.5];
  return [seed, seed, lattice, lattice, neural, neural, eng, eng, product, product, platform, platform, platform, site, site, devices, devices, ai, ai, [52, 0.1, 0.5, 19, 2.7, 1.5], row, row];
};

/** monotone cubic Hermite through keyed values: smooth velocity, never overshoots */
function mono(keys: readonly number[][], j: number, i: number, p: number) {
  const n = keys.length;
  const t = (k: number) => keys[k][0];
  const v = (k: number) => keys[k][j];
  const slope = (a: number, b: number) => (v(b) - v(a)) / (t(b) - t(a));
  const tan = (k: number) => {
    if (k <= 0 || k >= n - 1) return 0; // ease in/out at the very start and end
    const d0 = slope(k - 1, k), d1 = slope(k, k + 1);
    if (d0 * d1 <= 0) return 0; // direction change → settle, don't overshoot
    const m = (d0 + d1) / 2;
    const lim = 3 * Math.min(Math.abs(d0), Math.abs(d1));
    return Math.sign(m) * Math.min(Math.abs(m), lim);
  };
  const h = t(i + 1) - t(i);
  const u = clamp01((p - t(i)) / h);
  const u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * h * tan(i) + (-2 * u3 + 3 * u2) * v(i + 1) + (u3 - u2) * h * tan(i + 1);
}

interface Cam {
  pos: THREE.Vector3;
  tgt: THREE.Vector3;
  ox: number;
  oy: number;
  far: number;
}
const newCam = (): Cam => ({ pos: new THREE.Vector3(), tgt: new THREE.Vector3(), ox: 0, oy: 0, far: 1 });

function sampleCam(keys: FittedKey[], p: number, out: Cam) {
  const n = keys.length;
  let i = 0;
  while (i < n - 2 && p > keys[i + 1][0]) i++;
  const c = (j: number) => mono(keys, j, i, p);
  out.pos.set(c(1), c(2), c(3));
  out.tgt.set(c(4), c(5), c(6));
  out.ox = c(7);
  out.oy = c(8);
  out.far = c(9);
}

/* ------------------------------- helpers -------------------------------- */
type Mat = THREE.Material & { opacity: number };
function setOpacity(obj: THREE.Object3D, w: number) {
  const q = Math.round(w * 1000) / 1000;
  if (obj.userData.op === q) return;
  obj.userData.op = q;
  obj.visible = q > 0.002;
  if (!obj.visible) return;
  obj.traverse((o) => {
    if (o !== obj) o.userData.op = undefined; // children re-apply their own overrides
    const m = (o as THREE.Mesh).material as Mat | Mat[] | undefined;
    if (!m) return;
    (Array.isArray(m) ? m : [m]).forEach((mm) => {
      const b = (mm.userData.base as number | undefined) ?? 1;
      mm.opacity = b * w;
    });
  });
}
const withBase = <T extends THREE.Material>(m: T, b: number) => {
  m.userData.base = b;
  return m;
};

export interface EngineOptions {
  mobile: boolean;
  reducedMotion: boolean;
  onFrame?: (progress: number, darkness: number) => void;
}

/* ================================ ENGINE ================================ */

export class JourneyEngine {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  private updaters: ((p: number, t: number) => void)[] = [];
  private disposables: { dispose: () => void }[] = [];
  private target = 0;
  private progress = 0;
  private pointer = new THREE.Vector2();
  private pointerS = new THREE.Vector2();
  private running = false;
  private time = 0;
  private w = 1;
  private h = 1;
  private dark = 0;
  private cam = newCam();
  private keys: FittedKey[] = KEYS.map((k) => [...k, 0, 0, 1]);
  private layout: StageLayout | null = null;
  /** 1 on wide screens; below 1 side-by-side objects sit closer together */
  private spread = 1;
  private bgLight = new THREE.Color("#EDECE8");
  private bgDark = new THREE.Color("#060A15");
  private bg = new THREE.Color();
  private tmpV = new THREE.Vector3();

  constructor(private canvas: HTMLCanvasElement, private opts: EngineOptions) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    setTextureScale(opts.mobile); // must run before build() paints the textures
    this.readScreenDpr();
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 400);
    this.scene.fog = new THREE.Fog(this.bgLight.clone(), 34, 140);

    const pm = new THREE.PMREMGenerator(this.renderer);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environment = env;
    this.disposables.push(env, pm);
    const hemi = new THREE.HemisphereLight(0xffffff, 0x8c7aa8, 0.6);
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(6, 10, 8);
    key.target.position.set(30, 0, 0);
    this.scene.add(hemi, key, key.target);

    this.build();
    this.resize();
    this.update(0);
    this.render();
  }

  /* ------------------------------ public API ----------------------------- */
  setProgress(p: number) {
    this.target = clamp01(p);
    if (this.opts.reducedMotion) this.progress = this.target;
  }
  snap(p: number) {
    this.target = this.progress = clamp01(p);
    this.update(this.progress);
    this.render();
    this.opts.onFrame?.(this.progress, this.dark);
  }
  setPointer(x: number, y: number) {
    if (!this.opts.reducedMotion) this.pointer.set(x, y);
  }
  get currentProgress() {
    return this.progress;
  }
  /** QA helper: camera position/target at a given progress (no render) */
  sampleCamera(p: number) {
    const o = newCam();
    sampleCam(this.keys, p, o);
    return [o.pos.x, o.pos.y, o.pos.z, o.tgt.x, o.tgt.y, o.tgt.z];
  }
  /** world → CSS pixels inside the canvas; z>1 means behind the camera */
  project(x: number, y: number, z: number) {
    this.tmpV.set(x, y, z).project(this.camera);
    return { x: (this.tmpV.x * 0.5 + 0.5) * this.w, y: (-this.tmpV.y * 0.5 + 0.5) * this.h, behind: this.tmpV.z > 1 };
  }
  /** pick the render resolution for the screen we are on (re-run on zoom / monitor change) */
  private readScreenDpr() {
    const screenDpr = window.devicePixelRatio || 1;
    if (screenDpr === this.screenDpr) return;
    this.screenDpr = screenDpr;
    const which = this.opts.mobile ? "mobile" : "desktop";
    // standard 1x monitors are supersampled so small UI text stays legible
    this.dprMax = Math.min(Math.max(screenDpr, 1.5), MAX_DPR[which]);
    this.dprMin = Math.min(screenDpr, MIN_DPR[which]);
    this.dpr = this.dprMax;
    this.renderer.setPixelRatio(this.dpr);
  }
  resize() {
    this.readScreenDpr();
    const el = this.canvas.parentElement;
    const w = Math.max(1, el?.clientWidth ?? window.innerWidth);
    const h = Math.max(1, el?.clientHeight ?? window.innerHeight);
    const size = this.renderer.domElement;
    // a phone's address bar fires resize without changing the stage: reallocating would hitch
    if (w === this.w && h === this.h && size.width === Math.floor(w * this.dpr)) return;
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.layoutCamera();
  }
  /** the page reports where its copy is; call after resize() */
  setLayout(layout: StageLayout) {
    this.layout = layout;
    this.layoutCamera();
  }
  /** fits every camera key to this screen; runs on resize only, never per frame */
  private layoutCamera() {
    const { w, h } = this;
    this.spread = THREE.MathUtils.clamp(w / h / 1.6, 0.64, 1);
    const layout = this.layout ?? { safe: { l: 16, t: 84, r: w - 16, b: h - 60 }, copy: [] };
    const boxes = subjects(this.spread);
    const tgt = new THREE.Vector3(), dir = new THREE.Vector3();
    this.keys = KEYS.map((k, i) => {
      const box = boxes[i];
      // in the product world the camera aims at the product itself, so it stays centred between keys
      const chapter = KEY_CHAPTER[i];
      tgt.set(chapter >= 5 && chapter <= 8 ? box[0] : k[4], k[5], k[6]);
      dir.set(k[1] - k[4], k[2] - k[5], k[3] - k[6]);
      const base = dir.length();
      const area = freeArea(layout.safe, layout.copy[chapter] ?? [], box[3] / box[4]);
      // the long finale row needs a steeper angle when the space for it is not wide
      if (chapter === 9 && (area.r - area.l) / (area.b - area.t) < 1.7) dir.set(0.84, 0.3, 0.46);
      dir.normalize();
      const fit = fitBox(this.camera.fov, w, h, tgt, dir, box, area, base);
      dir.multiplyScalar(fit.d).add(tgt);
      return [k[0], dir.x, dir.y, dir.z, tgt.x, tgt.y, tgt.z, fit.ox, fit.oy, fit.d / base];
    });
  }
  /** rendering is allowed (in view, tab visible) */
  start() {
    this.running = true;
  }
  stop() {
    this.running = false;
  }
  get isRunning() {
    return this.running;
  }
  /**
   * One frame. Called from the shared GSAP ticker right after Lenis has
   * updated the scroll, so canvas and DOM copy move in the same frame.
   */
  frame(deltaMs: number) {
    if (!this.running) return;
    const dt = Math.min(0.05, Math.max(0.001, deltaMs / 1000));
    if (!this.opts.reducedMotion) this.time += dt;
    // Lenis already eases the scroll; this only irons out scrollbar/keyboard jumps
    const k = this.opts.reducedMotion ? 1 : 1 - Math.pow(0.00004, dt);
    const d = this.target - this.progress;
    this.progress = Math.abs(d) < 0.00002 ? this.target : this.progress + d * k;
    this.pointerS.lerp(this.pointer, 1 - Math.pow(0.03, dt));
    this.update(this.progress);
    this.render();
    this.adaptQuality(dt);
    this.opts.onFrame?.(this.progress, this.dark);
  }

  /* adaptive resolution: only a device that is slow for a sustained stretch
     gives up pixels, and never below dprMin so the screens stay readable */
  private slowFrames = 0;
  private dtFrames = 0;
  private dpr = 1;
  private dprMax = 1;
  private dprMin = 1;
  private screenDpr = 0;
  private adaptQuality(dt: number) {
    // 1/27s: a phone capped at 30fps (iOS Low Power Mode) is not "slow"
    if (dt > 1 / 27) this.slowFrames++;
    if (++this.dtFrames < 120) return;
    if (this.slowFrames > 72 && this.dpr > this.dprMin) this.setDpr(Math.max(this.dprMin, this.dpr - 0.25));
    this.slowFrames = 0;
    this.dtFrames = 0;
  }
  private setDpr(v: number) {
    this.dpr = v;
    this.dtFrames = 0;
    this.renderer.setPixelRatio(v);
    this.renderer.setSize(this.w, this.h, false);
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  destroy() {
    this.stop();
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (mat)
        (Array.isArray(mat) ? mat : [mat]).forEach((x) => {
          Object.values(x).forEach((v) => (v instanceof THREE.Texture ? v.dispose() : null));
          x.dispose();
        });
    });
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
  }

  /* -------------------------------- frame -------------------------------- */
  private update(p: number) {
    const t = this.time;
    this.dark = darknessAt(p);
    this.bg.copy(this.bgLight).lerp(this.bgDark, this.dark);
    this.scene.background = this.bg;
    (this.scene.fog as THREE.Fog).color.copy(this.bg);
    this.scene.environmentIntensity = lerp(1, 0.6, this.dark);
    this.renderer.toneMappingExposure = lerp(1, 1.12, this.dark);

    sampleCam(this.keys, p, this.cam);
    const fog = this.scene.fog as THREE.Fog;
    fog.near = 34 * this.cam.far;
    fog.far = 140 * this.cam.far;
    this.camera.position.copy(this.cam.pos);
    this.camera.position.x += this.pointerS.x * 0.35;
    this.camera.position.y += this.pointerS.y * 0.2;
    this.camera.lookAt(this.cam.tgt);
    this.camera.setViewOffset(this.w, this.h, -this.cam.ox * this.w, -this.cam.oy * this.h, this.w, this.h);
    this.camera.updateMatrixWorld();

    for (const u of this.updaters) u(p, t);
  }

  /* ================================= BUILD ================================ */
  private build() {
    const r = this.renderer;
    const mob = this.opts.mobile;
    const scene = this.scene;
    const dot = dotTexture(r);
    const radial = radialTexture();
    this.disposables.push(dot, radial);
    const dash = dashboardTexture(false, r); // shared by the platform window and the tablet
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();

    /* -------------------------- ambient environment ------------------------- */
    {
      // creation-area floor grid
      const N = 36, step = 1.6, pts: number[] = [];
      for (let i = -N / 2; i <= N / 2; i++) {
        pts.push(i * step, 0, (-N / 2) * step, i * step, 0, (N / 2) * step);
        pts.push((-N / 2) * step, 0, i * step, (N / 2) * step, 0, i * step);
      }
      const gg = new THREE.BufferGeometry();
      gg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      const gm = new THREE.LineBasicMaterial({ color: C.navy, transparent: true, depthWrite: false });
      const grid = new THREE.LineSegments(gg, gm);
      grid.position.set(-4, WORLD.floorY, 0);
      scene.add(grid);

      const navy = new THREE.Color(C.navy), lil = new THREE.Color("#9C7FE0");
      this.updaters.push((p) => {
        const d = this.dark;
        gm.color.copy(navy).lerp(lil, d);
        gm.opacity = lerp(0.05, 0.06, d) * (1 - smooth(range(p, 0.45, 0.5)));
        grid.visible = gm.opacity > 0.002;
      });
    }

    /* ------------------- light "product world" (enters right) ---------------- */
    const world = new THREE.Group();
    scene.add(world);
    {
      const fade = edgeFadeTexture();
      const wallMat = new THREE.MeshBasicMaterial({ color: "#EDECE8", alphaMap: fade, transparent: true, depthWrite: false, fog: false });
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(150, 60), wallMat);
      wall.position.set(9 + 75, 14, -16);
      wall.renderOrder = -3;
      const floorTex = canvasTexture(2048, 1024, (c) => {
        c.fillStyle = "#E7E6E2";
        c.fillRect(0, 0, 2048, 1024);
        c.strokeStyle = "rgba(11,31,58,0.05)";
        c.lineWidth = 2;
        for (let x = 0; x <= 2048; x += 28) {
          c.beginPath();
          c.moveTo(x, 0);
          c.lineTo(x, 1024);
          c.stroke();
        }
        for (let y = 0; y <= 1024; y += 28) {
          c.beginPath();
          c.moveTo(0, y);
          c.lineTo(2048, y);
          c.stroke();
        }
      });
      const floorMat = new THREE.MeshBasicMaterial({ map: floorTex, alphaMap: fade, transparent: true, depthWrite: false, fog: false });
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(150, 75), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(9 + 75, WORLD.floorY - 0.01, 21);
      floor.renderOrder = -2;
      world.add(wall, floor);
      // horizon line where wall meets floor
      const hz = new THREE.Mesh(new THREE.PlaneGeometry(150, 0.02), new THREE.MeshBasicMaterial({ color: C.navy, transparent: true, opacity: 0.08, alphaMap: fade, fog: false }));
      hz.material.userData.base = 0.08;
      hz.position.set(9 + 75, WORLD.floorY + 0.01, -15.9);
      world.add(hz);
      // a soft vertical light seam where the product world begins
      const seam = glow(dot, C.soft, 1, 0.45);
      seam.scale.set(2.2, 34, 1);
      seam.position.set(9.6, 6, -15.5);
      world.add(seam);
      const lightWall = new THREE.Color("#EDECE8"), white = new THREE.Color(0xffffff);
      this.updaters.push((p) => {
        setOpacity(world, smooth(range(p, 0.43, 0.47)) * (1 - smooth(range(p, 0.928, 0.936))));
        if (!world.visible) return;
        const dim = smooth(range(p, 0.862, 0.93));
        wallMat.color.copy(lightWall).lerp(this.bgDark, dim);
        floorMat.color.copy(white).lerp(this.bgDark, dim);
        hz.material.opacity = 0.08 * (1 - dim) * smooth(range(p, 0.43, 0.47));
        seam.material.opacity = 0.45 * (1 - dim) * smooth(range(p, 0.43, 0.47));
      });
    }
    const shadows: THREE.Mesh[] = [];
    this.updaters.push((p) => shadows.forEach((m) => setOpacity(m, smooth(range(p, 0.47, 0.52)) * (1 - smooth(range(p, 0.866, 0.905))))));
    const shadow = (x: number, z: number, sx: number, sz: number, op = 0.14) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), withBase(new THREE.MeshBasicMaterial({ map: radial, color: C.navy, transparent: true, depthWrite: false }), op));
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, WORLD.floorY + 0.02, z);
      m.scale.set(sx, sz, 1);
      shadows.push(m);
      return m;
    };

    /* ============================ 00 · SEED ================================= */
    const seed = new THREE.Group();
    scene.add(seed);
    {
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1, 1),
        phys({ color: C.purple, metalness: 0.35, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05, flatShading: true, emissive: new THREE.Color(C.purple), emissiveIntensity: 0 })
      );
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.03, 1)), withBase(new THREE.LineBasicMaterial({ color: "#C9B6F2", transparent: true }), 0.55));
      const halo = glow(dot, C.lilac, 5, 0.3, false);
      seed.add(halo, core, wire);

      // light trails: ellipses with a travelling visible window
      const trails = Array.from({ length: 4 }, (_, i) => {
        const n = 180;
        const pts = new THREE.EllipseCurve(0, 0, 1.9 + i * 0.45, 1.5 + i * 0.35, 0, Math.PI * 2, false, 0).getPoints(n);
        const doubled = [...pts, ...pts].map((v) => new THREE.Vector3(v.x, 0, v.y));
        const g = new THREE.BufferGeometry().setFromPoints(doubled);
        const l = new THREE.Line(g, withBase(new THREE.LineBasicMaterial({ color: i % 2 ? C.lilac : C.purple, transparent: true }), 0.8));
        l.rotation.set(0.9 + i * 0.35, i * 0.8, 0.2 * i);
        seed.add(l);
        return { g, n, speed: 0.08 + i * 0.03, ph: i * 0.23 };
      });

      // particles gathering into the seed
      const pn = mob ? 70 : 120;
      const from = new Float32Array(pn * 3), to = new Float32Array(pn * 3), cur = new Float32Array(pn * 3);
      for (let i = 0; i < pn; i++) {
        const a = new THREE.Vector3().randomDirection().multiplyScalar(3.2 + Math.random() * 2.2).multiply(new THREE.Vector3(1.15, 0.8, 0.9));
        const b = new THREE.Vector3().randomDirection().multiplyScalar(1.4 + Math.random() * 0.9);
        from.set([a.x, a.y, a.z], i * 3);
        to.set([b.x, b.y, b.z], i * 3);
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(cur, 3));
      const pmat = withBase(new THREE.PointsMaterial({ size: 0.07, map: dot, color: C.purple, transparent: true, depthWrite: false }), 0.9);
      seed.add(new THREE.Points(pg, pmat));

      this.updaters.push((p, t) => {
        const w = 1 - smooth(range(p, 0.29, 0.33));
        setOpacity(seed, w);
        if (!seed.visible) return;
        const grow = easeOut(range(p, 0, 0.05));
        const shrinkB = smooth(range(p, 0.08, 0.15));
        const toProduct = ease(range(p, 0.27, 0.33));
        seed.scale.setScalar(lerp(0.35, 1, grow) * lerp(1, 0.62, shrinkB) * lerp(1, 0.4, toProduct));
        seed.position.set(0, lerp(0, 1.4, toProduct) + Math.sin(t * 0.8) * 0.05, 0);
        core.rotation.set(t * 0.12 + p * 3, t * 0.2 + p * 5, 0);
        wire.rotation.copy(core.rotation);
        (core.material as THREE.MeshPhysicalMaterial).emissiveIntensity = this.dark * 0.9;
        halo.material.blending = this.dark > 0.5 ? THREE.AdditiveBlending : THREE.NormalBlending;
        halo.material.opacity = w * lerp(0.28, 0.7, this.dark);
        const tw = 1 - smooth(range(p, 0.11, 0.16));
        trails.forEach(({ g, n, speed, ph }) => {
          const start = Math.floor(((ph + t * speed + p * 2) % 1) * n);
          g.setDrawRange(start, Math.floor(n * 0.35 * tw));
        });
        const gather = ease(range(p, 0.0, 0.07));
        const pw = 1 - smooth(range(p, 0.09, 0.14));
        for (let i = 0; i < pn * 3; i++) cur[i] = lerp(from[i], to[i], gather);
        pg.attributes.position.needsUpdate = true;
        pmat.opacity = w * pw * 0.9;
      });
    }

    /* ========================== 01 · STRUCTURE ============================== */
    const lattice = new THREE.Group();
    scene.add(lattice);
    {
      const layerYs = [-1.6, -0.8, 0, 0.8, 1.6];
      const layerGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(4.8, 0.22, 3.2));
      const lineMat = withBase(new THREE.LineBasicMaterial({ color: C.navy, transparent: true }), 0.75);
      const layers = layerYs.map((y) => {
        const l = new THREE.LineSegments(layerGeo, lineMat);
        l.position.y = y;
        lattice.add(l);
        return l;
      });
      const corners: THREE.Vector3[] = [];
      layerYs.forEach((y) => [[-2.4, -1.6], [2.4, -1.6], [2.4, 1.6], [-2.4, 1.6]].forEach(([x, z]) => corners.push(new THREE.Vector3(x, y, z))));
      const nodeMat = withBase(new THREE.MeshBasicMaterial({ color: C.purple, transparent: true }), 1);
      const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(0.075, 16, 12), nodeMat, corners.length);
      lattice.add(nodes);
      const strutPts: number[] = [];
      [[-2.4, -1.6], [2.4, -1.6], [2.4, 1.6], [-2.4, 1.6], [0, 0]].forEach(([x, z]) => strutPts.push(x, -1.6, z, x, 1.6, z));
      const sg = new THREE.BufferGeometry();
      sg.setAttribute("position", new THREE.Float32BufferAttribute(strutPts, 3));
      const struts = new THREE.LineSegments(sg, withBase(new THREE.LineBasicMaterial({ color: C.purple, transparent: true }), 0.5));
      lattice.add(struts);
      const bp = new THREE.Mesh(new THREE.PlaneGeometry(13, 13), withBase(new THREE.MeshBasicMaterial({ map: blueprintTexture(r), transparent: true, depthWrite: false }), 1));
      bp.rotation.x = -Math.PI / 2;
      bp.position.y = -2.3;
      lattice.add(bp);
      // wireframe interfaces drifting in
      const wires = [
        { tex: websiteTexture(true, r), w: 2.6, h: 1.62, pos: new THREE.Vector3(-1.5, 2.9, -2.4), ry: 0.2 },
        { tex: mobileTexture(true, r), w: 0.86, h: 1.8, pos: new THREE.Vector3(2.6, 2.7, -2), ry: -0.35 },
      ].map((d) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(d.w, d.h), withBase(screenMat(d.tex), 0.92));
        m.position.copy(d.pos);
        m.rotation.y = d.ry;
        lattice.add(m);
        return { m, d };
      });
      const navy = new THREE.Color(C.navy), lil = new THREE.Color("#B79BF0"), purple = new THREE.Color(C.purple);

      this.updaters.push((p, t) => {
        const w = win(p, 0.075, 0.1, 0.29, 0.33);
        setOpacity(lattice, w);
        if (!lattice.visible) return;
        layers.forEach((l, i) => {
          const k = easeOut(range(p, 0.085 + i * 0.01, 0.12 + i * 0.01));
          l.scale.set(Math.max(0.001, k), 1, Math.max(0.001, k));
          l.position.y = layerYs[i] * lerp(0.2, 1, k);
        });
        corners.forEach((c, i) => {
          const k = easeOut(range(p, 0.1 + Math.floor(i / 4) * 0.01, 0.13 + Math.floor(i / 4) * 0.01));
          M.compose(c, Q.identity(), S.setScalar(Math.max(0.001, k)));
          nodes.setMatrixAt(i, M);
        });
        nodes.instanceMatrix.needsUpdate = true;
        sg.setDrawRange(0, Math.floor(smooth(range(p, 0.11, 0.14)) * 10));
        lineMat.color.copy(navy).lerp(lil, this.dark);
        nodeMat.color.copy(purple).lerp(lil, this.dark);
        (bp.material as THREE.MeshBasicMaterial).opacity = w * smooth(range(p, 0.08, 0.11)) * (1 - this.dark);
        wires.forEach(({ m, d }, i) => {
          const k = easeOut(range(p, 0.1 + i * 0.015, 0.14 + i * 0.015));
          m.position.set(d.pos.x * lerp(1.6, 1, k), d.pos.y + Math.sin(t * 0.6 + i) * 0.06, d.pos.z);
          (m.material as THREE.MeshBasicMaterial).opacity = w * k * (1 - smooth(range(p, 0.15, 0.18))) * 0.92;
        });
        lattice.rotation.y = smooth(range(p, 0.17, 0.3)) * 0.8 + Math.sin(t * 0.15) * 0.03;
        lattice.scale.setScalar(lerp(1, 1.08, smooth(range(p, 0.17, 0.25))));
      });
    }

    /* ======================== 02 · INTELLIGENCE ============================= */
    const neural = new THREE.Group();
    scene.add(neural);
    {
      const counts = mob ? [8, 12, 16] : [14, 22, 30];
      const radii = [3.0, 4.0, 5.0];
      const nodes: THREE.Vector3[] = [];
      const shellOf: number[] = [];
      counts.forEach((n, s) => {
        for (let i = 0; i < n; i++) {
          const y = 1 - (i / (n - 1)) * 2;
          const rad = Math.sqrt(1 - y * y);
          const th = i * 2.399963 + s;
          nodes.push(new THREE.Vector3(Math.cos(th) * rad, y * 0.55, Math.sin(th) * rad).multiplyScalar(radii[s] * (0.92 + Math.random() * 0.16)));
          shellOf.push(s);
        }
      });
      const edges: [number, number][] = [];
      nodes.forEach((_, i) => shellOf[i] === 0 && edges.push([-1, i]));
      for (let s = 0; s < counts.length - 1; s++)
        nodes.forEach((a, i) => {
          if (shellOf[i] !== s) return;
          nodes
            .map((b, j) => ({ j, d: shellOf[j] === s + 1 ? a.distanceTo(b) : 1e9 }))
            .sort((x, y) => x.d - y.d)
            .slice(0, 2)
            .forEach(({ j }) => edges.push([i, j]));
        });
      const core = new THREE.Vector3();
      const at = (i: number) => (i < 0 ? core : nodes[i]);
      const ep = new Float32Array(edges.length * 6);
      edges.forEach(([a, b], k) => {
        const A = at(a), B = at(b);
        ep.set([A.x, A.y, A.z, B.x, B.y, B.z], k * 6);
      });
      const eg = new THREE.BufferGeometry();
      eg.setAttribute("position", new THREE.BufferAttribute(ep, 3));
      neural.add(new THREE.LineSegments(eg, withBase(new THREE.LineBasicMaterial({ color: "#8C6BE0", transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }), 0.35)));
      const nm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 14, 10), withBase(new THREE.MeshBasicMaterial({ color: "#E4DAFF", transparent: true }), 1), nodes.length);
      neural.add(nm);
      const pulseN = mob ? 60 : 150;
      const pp = new Float32Array(pulseN * 3);
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pp, 3));
      neural.add(new THREE.Points(pg, withBase(new THREE.PointsMaterial({ size: 0.17, map: dot, color: "#BFD3FF", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 1)));
      const pulses = Array.from({ length: pulseN }, () => ({ e: Math.floor(Math.random() * edges.length), ph: Math.random(), sp: 0.4 + Math.random() * 0.6 }));

      this.updaters.push((p, t) => {
        const w = win(p, 0.165, 0.2, 0.28, 0.315);
        setOpacity(neural, w);
        if (!neural.visible) return;
        const grow = smooth(range(p, 0.17, 0.235));
        eg.setDrawRange(0, Math.floor(grow * edges.length) * 2);
        nodes.forEach((v, i) => {
          const k = smooth(range(grow, shellOf[i] * 0.25, shellOf[i] * 0.25 + 0.4));
          M.compose(v, Q.identity(), S.setScalar(Math.max(0.001, k * (1 + 0.25 * Math.sin(t * 2 + i)))));
          nm.setMatrixAt(i, M);
        });
        nm.instanceMatrix.needsUpdate = true;
        neural.rotation.y = t * 0.04 + p * 2;
        const live = Math.max(1, Math.floor(grow * edges.length));
        pulses.forEach((pl, i) => {
          pl.ph += 0.014 * pl.sp * (this.opts.reducedMotion ? 0 : 1);
          if (pl.ph > 1 || pl.e >= live) {
            pl.ph = 0;
            pl.e = Math.floor(Math.random() * live);
          }
          const [a, b] = edges[pl.e];
          const A = at(a), B = at(b);
          pp.set([lerp(A.x, B.x, pl.ph), lerp(A.y, B.y, pl.ph), lerp(A.z, B.z, pl.ph)], i * 3);
        });
        pg.attributes.position.needsUpdate = true;
      });
    }

    /* ========================= 03 · ENGINEERING ============================= */
    const eng = new THREE.Group();
    scene.add(eng);
    const engItems: { g: THREE.Object3D; home: THREE.Vector3; ry: number; s: number }[] = [];
    const MERGE_TO = new THREE.Vector3(0, 1.0, 0);
    {
      const lp = laptop(codeTexture());
      const rack = serverRack();
      const db = database();
      [
        { g: lp, home: new THREE.Vector3(-3.7, -1.9, 0.5), ry: 0.5, s: 0.78 },
        { g: rack, home: new THREE.Vector3(3.8, -1.0, -0.9), ry: -0.5, s: 0.95 },
        { g: db, home: new THREE.Vector3(3.1, -2.25, 1.5), ry: 0, s: 0.85 },
      ].forEach((d) => {
        eng.add(d.g);
        engItems.push(d);
      });
      const paths = [
        [new THREE.Vector3(-2.6, -0.6, 0.6), new THREE.Vector3(-1.2, 0.2, 0.6), new THREE.Vector3(1.4, 0.0, 0.2), new THREE.Vector3(3.2, -0.4, -0.6)],
        [new THREE.Vector3(3.6, -1.6, -0.3), new THREE.Vector3(3.5, -1.8, 0.6), new THREE.Vector3(3.1, -1.5, 1.4)],
      ].map((pts) => {
        const tb = tubeAlong(pts, C.lilac, 0.018, 0.85);
        eng.add(tb.mesh);
        return tb;
      });
      const fn = mob ? 16 : 36;
      const fp = new Float32Array(fn * 3);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
      eng.add(new THREE.Points(fg, withBase(new THREE.PointsMaterial({ size: 0.16, map: dot, color: "#E4DAFF", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 1)));

      this.updaters.push((p, t) => {
        const w = win(p, 0.265, 0.29, 0.4, 0.43);
        setOpacity(eng, w);
        if (!eng.visible) return;
        const merge = ease(range(p, 0.37, 0.425));
        engItems.forEach(({ g, home, ry, s }, i) => {
          const k = easeOut(range(p, 0.27 + i * 0.012, 0.31 + i * 0.012));
          g.position.set(home.x * this.spread, home.y + (1 - k) * -3, home.z);
          g.position.lerp(MERGE_TO, merge);
          g.position.y += Math.sin(t * 0.6 + i * 2) * 0.04;
          g.rotation.y = ry + (1 - k) * (i % 2 ? -1 : 1) * 1.2;
          g.scale.setScalar(Math.max(0.001, s * lerp(0.6, 1, k) * lerp(1, 0.12, merge)));
        });
        paths.forEach(({ mesh }, i) => {
          const k = smooth(range(p, 0.3 + i * 0.01, 0.33 + i * 0.01)) * (1 - merge);
          const idx = mesh.geometry.index!.count;
          mesh.scale.x = this.spread;
          mesh.geometry.setDrawRange(0, Math.floor((idx * k) / 6) * 6);
        });
        const flowK = smooth(range(p, 0.32, 0.34)) * (1 - merge);
        for (let i = 0; i < fn; i++) {
          const c = paths[i % 2].curve;
          const u = (i / fn + t * 0.18 * (this.opts.reducedMotion ? 0 : 1) + p * 2) % 1;
          c.getPoint(u, P);
          fp.set(flowK > 0.01 ? [P.x * this.spread, P.y, P.z] : [0, -999, 0], i * 3);
        }
        fg.attributes.position.needsUpdate = true;
      });
    }

    /* =============== 04 · ASSEMBLY → transition → 05 · PLATFORM ============== */
    const product = new THREE.Group();
    scene.add(product);
    {
      const SW = 6.4, SH = 4.0, s = SW / 1600;
      const frame = browserWindow(SW, SH, "app.godigitify.com");
      const screenBg = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ color: "#F6F7FB", transparent: true, toneMapped: false }));
      screenBg.position.z = 0.052;
      frame.add(screenBg);
      product.add(frame);
      const rects: [number, number, number, number, number][] = [
        // x, y, w, h, explode depth
        [0, 0, 250, 1000, 0.35],
        [260, 20, 1330, 120, 0.55],
        [300, 160, 296, 150, 1.25],
        [618, 160, 296, 150, 1.05],
        [936, 160, 296, 150, 1.15],
        [1254, 160, 296, 150, 0.95],
        [300, 340, 820, 400, 0.8],
        [1150, 340, 400, 400, 0.95],
        [300, 770, 1250, 200, 0.6],
      ];
      const scatter = [
        [-5.2, 2.6, -1], [-1.5, 3.4, -1.6], [-3.6, 3.0, 0.4], [-1.9, 2.4, 1.0], [1.8, 2.6, 0.9], [3.6, 3.1, 0.2], [0.2, 3.6, -0.6], [4.8, 2.5, -1], [-0.2, 2.0, 1.4],
      ];
      const tiles = rects.map(([x, y, w, h, depth], i) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w * s, h * s), screenMat(tile(dash, 1600, 1000, x, y, w, h)));
        const home = new THREE.Vector3((x + w / 2) * s - SW / 2, SH / 2 - (y + h / 2) * s, 0.06 + i * 0.002);
        const sc = new THREE.Vector3(...(scatter[i] as [number, number, number]));
        const spin = new THREE.Euler((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 0.3);
        product.add(m);
        return { m, home, sc, spin, depth, i };
      });
      const ground = shadow(0, 0, 9, 3.2, 0.16);
      scene.add(ground);

      this.updaters.push((p, t) => {
        // whole product visible from floating UI components (0.29) onwards
        const w = smooth(range(p, 0.29, 0.325)) * onStage(p, 0.628);
        setOpacity(product, w);
        if (!product.visible) return;
        const fw = smooth(range(p, 0.355, 0.39));
        setOpacity(frame, w * fw);
        frame.scale.setScalar(lerp(0.85, 1, easeOut(range(p, 0.355, 0.4))));
        // transition: slide right with the camera
        // transit: the product rides the camera's own target, so they move as one
        const go = range(p, 0.44, 0.515);
        const px = p <= 0.44 ? 0 : p >= 0.515 ? WORLD.platform.x : this.cam.tgt.x;
        product.position.set(px, WORLD.platform.y + Math.sin(go * Math.PI) * 0.25, 0);
        product.rotation.set(0, -Math.sin(go * Math.PI) * 0.28, 0);
        const ex = smooth(range(p, 0.53, 0.565)) * (1 - smooth(range(p, 0.595, 0.625)));
        tiles.forEach(({ m, home, sc, spin, depth, i }) => {
          const k = ease(range(p, 0.36 + i * 0.004, 0.4 + i * 0.004));
          const float = (1 - k) * Math.sin(t * 0.7 + i) * 0.08;
          m.position.set(lerp(sc.x * this.spread, home.x, k), lerp(sc.y, home.y, k) + float, lerp(sc.z, home.z, k) + ex * depth);
          m.rotation.set(spin.x * (1 - k), spin.y * (1 - k) + ex * -0.04, spin.z * (1 - k));
          m.scale.setScalar(lerp(0.75, 1, k));
        });
        ground.position.x = product.position.x;
      });
    }

    /* ============================ 06 · WEBSITE ============================== */
    const site = new THREE.Group();
    site.position.copy(WORLD.website);
    scene.add(site);
    {
      const SW = 6.4, SH = 4.0, s = SW / 1600;
      const frame = browserWindow(SW, SH, "godigitify.com");
      const bg = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ color: "#FBFAFD", transparent: true, toneMapped: false }));
      bg.position.z = 0.052;
      frame.add(bg);
      site.add(frame);
      const web = websiteTexture(false, r);
      const rects: [number, number, number, number][] = [
        [0, 20, 1600, 90],
        [40, 140, 800, 500],
        [860, 150, 690, 470],
        [56, 680, 480, 260],
        [562, 680, 480, 260],
        [1068, 680, 480, 260],
      ];
      const parts = rects.map(([x, y, w, h], i) => {
        // hinge each section at its top edge so it unfolds downward
        const hinge = new THREE.Group();
        hinge.position.set((x + w / 2) * s - SW / 2, SH / 2 - y * s, 0.06 + i * 0.002);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w * s, h * s), screenMat(tile(web, 1600, 1000, x, y, w, h)));
        m.position.y = -(h * s) / 2;
        hinge.add(m);
        site.add(hinge);
        return { hinge, i };
      });
      scene.add(shadow(WORLD.website.x, WORLD.website.z, 9, 3, 0.14));
      this.updaters.push((p, t) => {
        const w = smooth(range(p, 0.6, 0.63)) * onStage(p, 0.708);
        setOpacity(site, w);
        if (!site.visible) return;
        const rise = easeOut(range(p, 0.605, 0.645));
        site.position.y = WORLD.website.y + (1 - rise) * -1.6;
        site.rotation.x = (1 - rise) * -0.5;
        parts.forEach(({ hinge, i }) => {
          const k = ease(range(p, 0.63 + i * 0.008, 0.665 + i * 0.008));
          hinge.rotation.x = (1 - k) * -Math.PI / 2;
          hinge.position.z = 0.06 + i * 0.002 + Math.sin(k * Math.PI) * 0.5;
          hinge.visible = k > 0.001;
        });
        site.rotation.y = Math.sin(t * 0.25) * 0.015;
      });
    }

    /* ============================ 07 · MOBILE =============================== */
    const mobileG = new THREE.Group();
    scene.add(mobileG);
    {
      const X = WORLD.mobile.x;
      const center = phone(driverAppTexture());
      const left = phone(mobileTexture(false, r));
      const tab = tablet(dash);
      const devs = [
        { g: left, home: new THREE.Vector3(X - 3.0, 0.0, -0.4), ry: 0.38, s: 1.25 },
        { g: center, home: new THREE.Vector3(X, 0.35, 0.6), ry: 0, s: 1.45 },
        { g: tab, home: new THREE.Vector3(X + 3.4, 0.15, -0.6), ry: -0.38, s: 1.0 },
      ];
      devs.forEach((d) => mobileG.add(d.g));
      const links = [
        [new THREE.Vector3(X - 2.4, -1.3, -0.1), new THREE.Vector3(X - 1.2, -1.9, 0.4), new THREE.Vector3(X - 0.3, -1.4, 0.6)],
        [new THREE.Vector3(X + 0.4, -1.4, 0.6), new THREE.Vector3(X + 1.6, -1.95, 0.2), new THREE.Vector3(X + 2.6, -1.0, -0.4)],
        [new THREE.Vector3(WORLD.platform.x + 3.6, -2.3, 1.2), new THREE.Vector3(38, -2.45, 2.2), new THREE.Vector3(X - 3.2, -2.3, 0.2), new THREE.Vector3(X - 2.6, -1.3, -0.2)],
      ].map((pts) => {
        const tb = tubeAlong(pts, C.purple, 0.02, 0.9);
        mobileG.add(tb.mesh);
        return tb;
      });
      const fn = mob ? 24 : 54;
      const fp = new Float32Array(fn * 3);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
      const fMat = withBase(new THREE.PointsMaterial({ size: 0.17, map: dot, color: C.purple, transparent: true, depthWrite: false }), 1);
      mobileG.add(new THREE.Points(fg, fMat));
      const devShadows = devs.map((d) => {
        const m = shadow(d.home.x, d.home.z, 2.4 * d.s, 1.1, 0.13);
        scene.add(m);
        return m;
      });
      /** pulls x towards the centre phone on narrow screens */
      const near = (x: number) => X + (x - X) * this.spread;

      this.updaters.push((p, t) => {
        const w = smooth(range(p, 0.69, 0.71)) * onStage(p, 0.79);
        setOpacity(mobileG, w);
        const retire = 1 - smooth(range(p, 0.87, 0.895));
        links.forEach(({ mesh }) => setOpacity(mesh, w * retire));
        if (!mobileG.visible) return;
        devs.forEach(({ g, home, ry, s }, i) => {
          const k = easeOut(range(p, 0.7 + i * 0.012, 0.745 + i * 0.012));
          devShadows[i].position.x = near(home.x);
          g.position.set(near(home.x), home.y + (1 - k) * -3 + Math.sin(t * 0.7 + i * 2) * 0.05, home.z);
          g.rotation.set(0, ry + (1 - k) * (i - 1) * 1.4, 0);
          g.scale.setScalar(Math.max(0.001, s * k));
        });
        links.forEach(({ mesh }, i) => {
          mesh.scale.x = this.spread;
          mesh.position.x = X * (1 - this.spread);
          const k = smooth(range(p, (i === 2 ? 0.7 : 0.745) + i * 0.006, (i === 2 ? 0.75 : 0.77) + i * 0.006));
          const n = mesh.geometry.index!.count;
          mesh.geometry.setDrawRange(0, Math.floor((n * k) / 6) * 6);
        });
        const on = smooth(range(p, 0.765, 0.78));
        for (let i = 0; i < fn; i++) {
          const c = links[i % 3].curve;
          const u = (i / fn + t * 0.15 * (this.opts.reducedMotion ? 0 : 1) + p * 3) % 1;
          c.getPoint(u, P);
          fp.set(on > 0.01 ? [near(P.x), P.y, P.z] : [0, -999, 0], i * 3);
        }
        fg.attributes.position.needsUpdate = true;
        fMat.opacity = w * on * retire;
      });
    }

    /* =========================== 08 · AI INSIDE ============================= */
    // Clean, symmetric composition: chip centred on the floor, Copilot panel
    // above it, two insight cards level on either side, three tidy traces.
    const aiG = new THREE.Group();
    scene.add(aiG);
    {
      const X = WORLD.ai.x;
      const chipY = WORLD.floorY + 0.25;
      const chip = aiChip();
      chip.position.set(X, chipY, 1.4);
      chip.scale.setScalar(0.62);
      aiG.add(chip);
      const pool = glow(radial, C.lilac, 5, 0.4, false);
      pool.position.set(X, WORLD.floorY + 0.4, 1.4);
      aiG.add(pool);
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.85), withBase(screenMat(assistantTexture()), 1));
      panel.position.set(X, 1.05, 0);
      aiG.add(panel);
      const cardY = 0.75;
      const cards = [
        { tex: insightTexture("Demand forecast", "+18%", "next 7 days · 94% confidence", true), pos: new THREE.Vector3(X - 3.15, cardY, 0.25), ry: 0.2 },
        { tex: insightTexture("Auto-resolved", "142", "support tickets this week", false), pos: new THREE.Vector3(X + 3.15, cardY, 0.25), ry: -0.2 },
      ].map((d) => {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.0), withBase(screenMat(d.tex), 1));
        m.position.copy(d.pos);
        m.rotation.y = d.ry;
        aiG.add(m);
        return { m, d };
      });
      // orthogonal "circuit" traces: up from the chip, across, up into each panel
      const top = chipY + 0.12;
      const traces = [
        [new THREE.Vector3(X, top, 1.0), new THREE.Vector3(X, -0.9, 0.6), new THREE.Vector3(X, -0.38, 0.02)],
        [new THREE.Vector3(X - 0.5, top, 1.2), new THREE.Vector3(X - 1.6, -1.55, 0.8), new THREE.Vector3(X - 3.0, -1.35, 0.35), new THREE.Vector3(X - 3.15, cardY - 0.52, 0.25)],
        [new THREE.Vector3(X + 0.5, top, 1.2), new THREE.Vector3(X + 1.6, -1.55, 0.8), new THREE.Vector3(X + 3.0, -1.35, 0.35), new THREE.Vector3(X + 3.15, cardY - 0.52, 0.25)],
      ].map((pts) => {
        const tb = tubeAlong(pts, C.lilac, 0.012, 0.85);
        aiG.add(tb.mesh);
        return tb;
      });
      // small terminal dots where traces meet panels
      const ends = traces.map(({ curve }) => {
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), withBase(new THREE.MeshBasicMaterial({ color: C.purple, transparent: true }), 1));
        d.position.copy(curve.getPoint(1));
        aiG.add(d);
        return d;
      });
      const fn = mob ? 9 : 18;
      const fp = new Float32Array(fn * 3);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
      const fMat = withBase(new THREE.PointsMaterial({ size: 0.13, map: dot, color: C.purple, transparent: true, depthWrite: false }), 1);
      aiG.add(new THREE.Points(fg, fMat));
      scene.add(shadow(X, 0.6, 9.5, 3.0, 0.1));
      const near = (x: number) => X + (x - X) * aiSpread(this.spread);
      const endX = ends.map((d) => d.position.x);

      this.updaters.push((p, t) => {
        const w = smooth(range(p, 0.775, 0.795));
        setOpacity(aiG, w);
        if (!aiG.visible) return;
        const ck = easeOut(range(p, 0.785, 0.81));
        chip.position.y = chipY + (1 - ck) * -1.0;
        chip.rotation.y = (1 - ck) * 1.2;
        pool.material.opacity = w * ck * 0.4;
        traces.forEach(({ mesh }, i) => {
          mesh.scale.x = aiSpread(this.spread);
          mesh.position.x = X * (1 - aiSpread(this.spread));
          ends[i].position.x = near(endX[i]);
          const k = smooth(range(p, 0.805 + i * 0.004, 0.83 + i * 0.004));
          const n = mesh.geometry.index!.count;
          mesh.geometry.setDrawRange(0, Math.floor((n * k) / 6) * 6);
          ends[i].visible = k > 0.98;
        });
        const pk = easeOut(range(p, 0.825, 0.85));
        panel.scale.setScalar(Math.max(0.001, lerp(0.9, 1, pk)));
        (panel.material as THREE.MeshBasicMaterial).opacity = w * pk;
        panel.position.y = 1.05 + (1 - pk) * -0.35 + Math.sin(t * 0.6) * 0.03;
        cards.forEach(({ m, d }, i) => {
          const k = easeOut(range(p, 0.83 + i * 0.006, 0.855 + i * 0.006));
          m.position.set(near(d.pos.x), d.pos.y + (1 - k) * -0.3 + Math.sin(t * 0.7 + i * 2) * 0.03, d.pos.z);
          (m.material as THREE.MeshBasicMaterial).opacity = w * k;
        });
        const on = smooth(range(p, 0.84, 0.855));
        for (let i = 0; i < fn; i++) {
          const u = (i / fn + t * 0.2 * (this.opts.reducedMotion ? 0 : 1) + p * 3) % 1;
          traces[i % 3].curve.getPoint(u, P);
          fp.set(on > 0.01 ? [near(P.x), P.y, P.z] : [0, -999, 0], i * 3);
        }
        fg.attributes.position.needsUpdate = true;
        fMat.opacity = w * on;
      });
    }

    /* ==================== 09 · FINALE: CONNECTED ECOSYSTEM ================== */
    // The camera turns back along the row. One clean line draws left → right,
    // dropping a node under each product; DOM pills (see FINALE_NODES) label them.
    const eco = new THREE.Group();
    scene.add(eco);
    {
      const y = WORLD.floorY + 0.06, z = 2.8;
      const xs = FINALE_NODES.map((n) => n.at[0]);
      const x0 = xs[0] - 4, x1 = xs[xs.length - 1] + 4;
      const line = tubeAlong([new THREE.Vector3(x0, y, z), new THREE.Vector3((x0 + x1) / 2, y, z), new THREE.Vector3(x1, y, z)], C.soft, 0.02, 1);
      eco.add(line.mesh);
      const nodes = FINALE_NODES.map((n) => {
        const g = new THREE.Group();
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 12, 48), withBase(new THREE.MeshBasicMaterial({ color: C.soft, transparent: true }), 1));
        ring.rotation.x = -Math.PI / 2;
        const core = new THREE.Mesh(new THREE.CircleGeometry(0.1, 32), withBase(new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true }), 1));
        core.rotation.x = -Math.PI / 2;
        core.position.y = 0.002;
        const pulse = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.27, 48), withBase(new THREE.MeshBasicMaterial({ color: C.soft, transparent: true, side: THREE.DoubleSide }), 0.6));
        pulse.rotation.x = -Math.PI / 2;
        // a short riser from the node up to the product
        const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 8), withBase(new THREE.MeshBasicMaterial({ color: C.soft, transparent: true }), 0.6));
        g.add(ring, core, pulse, riser);
        g.position.set(n.at[0], y, z);
        eco.add(g);
        return { g, pulse, riser, x: n.at[0], top: n.riserTop };
      });
      const fn = mob ? 10 : 22;
      const fp = new Float32Array(fn * 3);
      const fg = new THREE.BufferGeometry();
      fg.setAttribute("position", new THREE.BufferAttribute(fp, 3));
      eco.add(new THREE.Points(fg, withBase(new THREE.PointsMaterial({ size: 0.22, map: dot, color: "#FFFFFF", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 0.9)));
      const halo = glow(dot, C.purple, 60, 0.28);
      halo.position.set(44, 2, -26);
      eco.add(halo);

      this.updaters.push((p, t) => {
        const w = smooth(range(p, 0.875, 0.905));
        setOpacity(eco, w);
        if (!eco.visible) return;
        const draw = ease(range(p, 0.895, 0.945));
        const n = line.mesh.geometry.index!.count;
        line.mesh.geometry.setDrawRange(0, Math.floor((n * draw) / 6) * 6);
        const head = lerp(x0, x1, draw);
        nodes.forEach(({ g, pulse, riser, x, top }, i) => {
          const k = easeOut(range(head, x - 0.5, x + 1.5));
          g.scale.setScalar(Math.max(0.001, k));
          const rh = Math.max(0.001, (top - y) * smooth(range(p, 0.935 + i * 0.004, 0.955 + i * 0.004)));
          riser.scale.y = rh;
          riser.position.y = rh / 2;
          const ph = (t * 0.6 + i * 0.25) % 1;
          pulse.scale.setScalar(1 + ph * 1.6);
          (pulse.material as THREE.MeshBasicMaterial).opacity = w * k * 0.6 * (1 - ph);
        });
        for (let i = 0; i < fn; i++) {
          const u = (i / fn + t * 0.06 * (this.opts.reducedMotion ? 0 : 1)) % 1;
          const x = lerp(x0, x1, u);
          fp.set(x < head ? [x, y + 0.03, z] : [0, -999, 0], i * 3);
        }
        fg.attributes.position.needsUpdate = true;
      });
    }
  }
}
