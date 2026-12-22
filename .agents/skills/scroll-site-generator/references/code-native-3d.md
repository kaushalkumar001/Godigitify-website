# Code-native 3D architecture (PortalGL-style)

Use this when the brief is a **story told by real-time 3D objects**, not a
filmed product: "an idea becomes a product", process journeys, SaaS/agency
sites, anything with blueprints, assemblies, networks, dashboards. Also the
fallback when Higgsfield credits/network are unavailable. Zero generation
spend; everything is procedural Three.js + canvas-drawn textures.

Reference build: Godigitify (`frontend/src/app/_components/journey/`) from
the brief in `references/briefs/godigitify.md`.

## What the PortalGL reference video actually does (study notes)

- Light off-white stage (#E9E9E7-ish) with tiny centred copy and a few big,
  glossy, environment-lit objects floating at different depths.
- One fixed full-screen WebGL canvas; DOM copy scrolls/pins over it. Objects
  are *anchored to DOM boxes* and carried from one section to the next — the
  same object survives the cut, so it reads as one film.
- Technical "blueprint" framing: thin red/brand-colour outlined boxes,
  callout lines with dot labels, monospace metadata (dates, coordinates).
- Big light→dark switch mid-page (space, stars, planet horizon), then a
  dramatic glowing ring reveal and a huge wordmark footer.
- Small persistent UI chrome: centred logo pill top, sound pill top-right,
  command pill bottom-centre.

Take the *grammar*, never the assets, wordmark or copy.

## Structure

```
journey/
  journeyData.ts   chapters: id, range [start,end] in 0..1, copy, theme
  engine.ts        framework-free class: new JourneyEngine(canvas, opts)
                   .setProgress(p) .setPointer(x,y) .resize() .destroy()
  textures.ts      canvas-2D drawn textures (UI mockups, labels, docs)
  Journey.tsx      "use client": tall section (N×100vh), sticky stage,
                   canvas + DOM overlays, Lenis + ScrollTrigger → progress
```

Keep the engine framework-free so it can be tested in a bare HTML page and
reused outside React.

## Engine rules

- ONE scene, ONE camera, ONE renderer. Each chapter is a `THREE.Group` with
  a weight `w = band(p, start, end, fade)`; inside, a local `t` in 0..1
  drives the choreography. Never build separate canvases per section.
- A "hero object" persists across chapters and transforms (sphere →
  wireframe blueprint → assembled stack → shielded core → launched
  product). This is what makes it feel continuous.
- Camera position/target are keyframed against progress and eased with
  Catmull-Rom (`THREE.CatmullRomCurve3`) — never jump.
- Background + fog colour lerp between light and dark keyframes; the DOM
  text colour flips with the same value so contrast never breaks.
- Realistic lighting cheaply: `RoomEnvironment` → PMREM env map,
  `MeshPhysicalMaterial` (clearcoat, metalness, transmission sparingly).
- Lines: `LineSegments` + `setDrawRange` for "drawing" connections. Data
  flow: a single `Points` buffer whose positions are lerped along edges.
- Textures for UI mockups are drawn with 2D canvas at 2× and reused — no
  image downloads, crisp at any DPR.
- Pointer parallax: lerp a small camera offset toward the cursor.

## Performance & a11y checklist

- `renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2))`.
- Halve particle/node counts under 768px; widen FOV so compositions fit
  portrait; move copy to bottom-third on mobile.
- Pause rendering when the section is off-screen (IntersectionObserver)
  and when `document.hidden`.
- `prefers-reduced-motion`: no Lenis, no idle float, no parallax; scroll
  still advances the story (user-driven).
- WebGL unavailable → keep DOM copy, show a static gradient stage.
- Dispose geometries/materials/textures in `destroy()`.
- Real `<h2>` headings in the DOM overlays (SEO) and working `<a>` CTAs.

## Verification

Expose `window.__journey = engine` in dev. In headless Chrome, step
progress (`engine.setProgress(x); engine.render()`) and screenshot each
chapter midpoint + each transition; repeat at 390×844. Check console for
WebGL errors.

## Vertical → horizontal midpoint transition (Godigitify v3)

Brief asks: "first half vertical creation story, then the experience moves
horizontally from the right while the user keeps scrolling down". Do it in
3D, not with a translated DOM track — the camera *trucks along +x* through
one wide world. Reference: `frontend/src/app/_components/journey/` (v3).

- One ScrollTrigger (start top/top, end bottom/bottom) → progress 0..1. The
  vertical chapters live at x≈0; horizontal chapters at x = 22, 38, 53, 67.
- Transit (≈.44–.52): the assembled product's x is eased 0→22 and the camera
  x is *derived from the product's x* (override the keyed camera x inside the
  transit window) so it rides with the product instead of racing ahead.
  Look only ~1 unit ahead (`lead = sin(t·π)·0.9`).
- "New scene enters from the right": a light backdrop wall + floor starting at
  x≈9 with a soft alpha ramp (2.5% of width) and a faint vertical light seam,
  `fog:false`, `depthWrite:false`, renderOrder < 0. Background colour flips to
  light as the wall fills the frame (`darknessAt(p)` shared with the DOM ink).
- Horizontal copy is pinned to world anchors: `engine.project(x,y,z)` → CSS
  px → `translate3d` each frame, so text travels sideways with the camera. On
  mobile, ignore the anchor and dock copy at the bottom.
- "Physical assembly": cut ONE UI texture into tiles (`texture.clone()` +
  repeat/offset) — they float as UI components, then snap into a browser
  frame; later the same tiles explode in z ("UI unfolds in 3D"). Website
  sections unfold on top-edge hinges (`rotation.x: -π/2 → 0`).
- Draw tubes progressively with `geometry.setDrawRange(0, k·indexCount)`
  (round to a multiple of 6). Flow dots ride `curve.getPoint(u)`.
- Every floor shadow goes into one list faded by the world's opacity — stray
  shadow blobs in the dark opening are the classic bug.

## Smoothness checklist (learned on Godigitify v3)

- ONE frame clock: `gsap.ticker.add((time, dt) => { lenis.raf(time*1000); engine.frame(dt) })`,
  Lenis `autoRaf:false`, `lagSmoothing(0)`. Never give the engine its own rAF.
- Camera keys through a **monotone cubic Hermite** (Fritsch–Carlson tangents),
  not per-segment eased Catmull-Rom: eased segments stop at every key and
  read as stop-and-go; monotone cubic keeps velocity continuous without
  overshoot. In horizontal sections keep x strictly increasing (soft holds,
  never drift backwards).
- Objects that travel with the camera (the transit product) should ride the
  camera's own curve (`camX(p)`), not a separate easing — two curves = hitch.
- Section height in CSS media queries, not React state (post-mount height
  change = layout shift + stale ScrollTrigger). `ScrollTrigger.refresh()`
  once after the engine boots; `ignoreMobileResize:true`; refresh only on
  width changes.
- Cache DOM writes (only set a style when its string changed); cache group
  opacity (skip traversal when unchanged, invalidate children).
- Adaptive DPR that only steps *down* (up/down oscillation shimmers).
- Light↔dark: dim opaque environment planes toward the dark bg colour
  instead of alpha-fading them (alpha over dark = muddy grey).
- Horizontal chapter copy: dock in a fixed column and slide it in from the
  right (`translateX`), frame 3D with `setViewOffset` shift — world-pinned
  labels drift off-screen when the camera never stops.
- QA: sample `sampleCamera(p)` at 2000 steps (max step / accel jump), and
  diff consecutive rendered frames across the timeline to find pops.
- No decorative dust/stars by default; only particles with a job.
