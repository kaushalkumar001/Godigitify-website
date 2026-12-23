/**
 * Sharpness settings for the journey, shared by the renderer and its textures.
 * The 3D stage has to match the screen's real pixels or UI text looks soft.
 */

/** highest pixel ratio we render at (phones are usually 2.6–3x, Retina laptops 2x) */
export const MAX_DPR = { mobile: 3, desktop: 2 };
/** adaptive quality never goes below this (or below the screen's own ratio) */
export const MIN_DPR = { mobile: 2, desktop: 1.5 };

let textureScale = 1;

/**
 * How much denser than their nominal size the UI textures are painted.
 * Desktop shows the screens large, so they need 2x. On a phone the same screens
 * cover far fewer pixels, and 1.25x keeps canvas memory safe on iOS.
 */
export function setTextureScale(mobile: boolean) {
  textureScale = mobile ? 1.25 : 2;
}

/** a canvas you draw on in w×h units, backed by a denser bitmap */
export function hiDpiCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  // keep already-large canvases within a 4096px side, the safe GPU limit on phones
  const k = Math.max(1, Math.min(textureScale, 4096 / Math.max(w, h)));
  const c = document.createElement("canvas");
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  const ctx = c.getContext("2d") as CanvasRenderingContext2D;
  ctx.scale(c.width / w, c.height / h);
  return [c, ctx];
}
