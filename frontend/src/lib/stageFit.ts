/**
 * Responsive framing for the scroll-driven 3D stages (homepage and industries).
 *
 * The page measures where its copy really sits; the camera is then placed so the
 * subject fits the space that is left. No device breakpoints are involved, so it
 * holds for any screen: small phones, foldables, tablets, landscape, ultrawide.
 */
import { MathUtils, Vector3 } from "three";

/** screen rectangle in CSS pixels, relative to the stage */
export interface Rect {
  l: number;
  t: number;
  r: number;
  b: number;
}
/** world-space box: centre x y z, then half sizes */
export type Box = [cx: number, cy: number, cz: number, hw: number, hh: number, hd: number];

/** What the page tells the engine: the usable stage, and per step the copy to keep clear of. */
export interface StageLayout {
  safe: Rect;
  copy: Rect[][];
}

const width = (r: Rect) => r.r - r.l;
const height = (r: Rect) => r.b - r.t;

/** Cuts each obstacle out of `safe`, keeping the side where a subject of this aspect ends up largest. */
export function freeArea(safe: Rect, obstacles: Rect[], aspect: number, gap = 20): Rect {
  const score = (r: Rect) => Math.min(width(r) / aspect, height(r));
  return obstacles.reduce((area, o) => {
    if (o.l >= area.r || o.r <= area.l || o.t >= area.b || o.b <= area.t) return area;
    return [
      { ...area, l: o.r + gap },
      { ...area, r: o.l - gap },
      { ...area, t: o.b + gap },
      { ...area, b: o.t - gap },
    ].reduce((best, r) => (score(r) > score(best) ? r : best));
  }, safe);
}

const f = new Vector3();
const s = new Vector3();
const u = new Vector3();
const c = new Vector3();
const UP = new Vector3(0, 1, 0);

/**
 * Distance from `target` along `dir` at which the box fits `area`, plus the frame
 * shift (fraction of the stage) that centres it there. Never closer than `minDist`.
 */
export function fitBox(fov: number, w: number, h: number, target: Vector3, dir: Vector3, box: Box, area: Rect, minDist: number) {
  const tan = Math.tan(MathUtils.degToRad(fov / 2));
  const px = h / (2 * tan); // pixels per unit of view-space tangent
  f.copy(dir).normalize().negate();
  s.crossVectors(f, UP).normalize();
  u.crossVectors(s, f);

  const bounds = (d: number) => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (let i = 0; i < 8; i++) {
      c.set(box[0] + (i & 1 ? box[3] : -box[3]), box[1] + (i & 2 ? box[4] : -box[4]), box[2] + (i & 4 ? box[5] : -box[5])).sub(target);
      const z = c.dot(f) + d;
      if (z < 0.5) return null; // behind or touching the camera
      const x = (c.dot(s) / z) * px;
      const y = (-c.dot(u) / z) * px;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    return { x0, x1, y0, y1 };
  };
  const aw = Math.max(40, width(area));
  const ah = Math.max(40, height(area));
  const fits = (d: number) => {
    const b = bounds(d);
    return !!b && b.x1 - b.x0 <= aw && b.y1 - b.y0 <= ah;
  };
  let lo = minDist;
  let hi = 320;
  if (fits(lo)) hi = lo;
  else
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (fits(mid)) hi = mid;
      else lo = mid;
    }
  const b = bounds(hi) ?? { x0: 0, x1: 0, y0: 0, y1: 0 };
  return {
    d: hi,
    ox: ((area.l + area.r) / 2 - (w / 2 + (b.x0 + b.x1) / 2)) / w,
    oy: ((area.t + area.b) / 2 - (h / 2 + (b.y0 + b.y1) / 2)) / h,
  };
}

/** Where some copy is actually painted inside `stage`, ignoring any animation transform on `moved`. */
export function copyRect(stage: HTMLElement, moved: HTMLElement, parts: Iterable<Element>): Rect | null {
  const base = stage.getBoundingClientRect();
  const m = new DOMMatrixReadOnly(getComputedStyle(moved).transform);
  const out: Rect = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
  const range = document.createRange();
  for (const el of parts) {
    range.selectNodeContents(el);
    for (const q of range.getClientRects()) {
      if (!q.width || !q.height) continue;
      out.l = Math.min(out.l, q.left - base.left - m.m41);
      out.r = Math.max(out.r, q.right - base.left - m.m41);
      out.t = Math.min(out.t, q.top - base.top - m.m42);
      out.b = Math.max(out.b, q.bottom - base.top - m.m42);
    }
  }
  return out.r > out.l ? out : null;
}
