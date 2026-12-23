"use client";

/**
 * Godigitify — "From nothing to something extraordinary."
 * One pinned stage driven by one ScrollTrigger → one progress value (0..1).
 * The JourneyEngine renders the 3D world; this component choreographs the
 * DOM copy against the same progress:
 *   - vertical chapters: copy fixed to the viewport (left / right / centre)
 *   - horizontal chapters: copy pinned to a world anchor via engine.project(),
 *     so it travels sideways with the camera
 * See journeyData.ts for the timeline.
 */
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Globe, LayoutDashboard, Smartphone } from "lucide-react";
import { CHAPTERS, FINALE_NODES, JOURNEY_HEIGHT_VH, darknessAt } from "./journeyData";

const NODE_ICONS = { dashboard: LayoutDashboard, globe: Globe, phone: Smartphone, ai: BrainCircuit };
import type { JourneyEngine } from "./engine";
import { copyRect, type Rect } from "../../../lib/stageFit";

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const INK_L = [11, 31, 58], INK_D = [255, 255, 255], BG_L = [237, 236, 232], BG_D = [6, 10, 21];

const styleCache = new WeakMap<HTMLElement, Record<string, string>>();
function css(el: HTMLElement, prop: string, value: string) {
  let c = styleCache.get(el);
  if (!c) styleCache.set(el, (c = {}));
  if (c[prop] === value) return;
  c[prop] = value;
  if (prop.startsWith("--")) el.style.setProperty(prop, value);
  else (el.style as unknown as Record<string, string>)[prop] = value;
}
const r3 = (n: number) => (Math.round(n * 1000) / 1000).toString();

function visibility(p: number, i: number) {
  const [a, b] = CHAPTERS[i].range;
  const span = b - a;
  const first = i === 0, last = i === CHAPTERS.length - 1;
  const fin = first ? 1 : smooth((p - (a + span * 0.06)) / (span * 0.22));
  const fout = last ? 1 : 1 - smooth((p - (b - span * 0.22)) / (span * 0.18));
  return { fin, fout, o: fin * fout };
}

export default function GodigitifyJourney() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  /** portrait: copy sits under the scene. floating: room for labels pinned to the 3D finale */
  const layoutRef = useRef({ portrait: false, floating: true });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chromeLabelRef = useRef<HTMLSpanElement>(null);
  const chromeBarRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const transitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeHalf = useRef<number[]>([0, 0, 0, 0]);
  const engineRef = useRef<JourneyEngine | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lastActive = useRef(-1);
  const [ready, setReady] = useState(false);
  const [noWebGL, setNoWebGL] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  /* ------------------------- DOM choreography ------------------------- */
  const paint = (p: number) => {
    const root = rootRef.current;
    if (!root) return;
    const dark = darknessAt(p);
    css(root, "--ink-rgb", mix(INK_L, INK_D, dark).join(","));
    css(root, "--bg-rgb", mix(BG_L, BG_D, dark).join(","));
    css(root, "--accent", dark > 0.5 ? "#B79BF0" : "#5B2D90");
    const eng = engineRef.current;
    const { portrait, floating } = layoutRef.current;

    let active = 0;
    CHAPTERS.forEach((c, i) => {
      if (p >= c.range[0]) active = i;
      const el = blockRefs.current[i];
      if (!el) return;
      const { fin, fout, o } = visibility(p, i);
      css(el, "opacity", r3(o));
      css(el, "visibility", o < 0.01 ? "hidden" : "visible");
      css(el, "pointerEvents", o > 0.6 ? "auto" : "none");
      if (o < 0.01) return;
      if (c.mode === "horizontal") {
        // horizontal chapters slide in from the right and leave to the left
        if (!reduced && !portrait) css(el, "transform", `translate3d(${((1 - fin) * 70 - (1 - fout) * 70).toFixed(1)}px, 0, 0)`);
      } else if (!reduced) {
        css(el, "transform", `translate3d(0, ${((1 - fin) * 40 - (1 - fout) * 40).toFixed(1)}px, 0)`);
      }
    });
    if (lastActive.current !== active) {
      lastActive.current = active;
      const c = CHAPTERS[active];
      if (chromeLabelRef.current) chromeLabelRef.current.textContent = `${c.code} — ${c.label}`;
    }
    if (chromeBarRef.current) css(chromeBarRef.current, "transform", `scaleX(${r3(p)})`);
    if (hintRef.current) css(hintRef.current, "opacity", r3(1 - smooth(p / 0.025)));
    // finale: labelled nodes appear as the connecting line reaches them
    FINALE_NODES.forEach((n, i) => {
      const el = nodeRefs.current[i];
      if (!el) return;
      const k = !floating || !eng ? 0 : smooth((p - (0.905 + i * 0.011)) / 0.02);
      css(el, "opacity", r3(k));
      css(el, "visibility", k < 0.01 ? "hidden" : "visible");
      if (k < 0.01 || !eng) return;
      const s = eng.project(n.at[0], n.at[1], n.at[2]);
      const half = nodeHalf.current[i] + 10;
      const x = Math.min(window.innerWidth - half, Math.max(half, s.x)); // never clipped by the edge
      css(el, "transform", `translate3d(${x.toFixed(1)}px, ${(s.y + (1 - k) * 10).toFixed(1)}px, 0)`);
    });
    if (transitRef.current) {
      const k = smooth((p - 0.44) / 0.025) * (1 - smooth((p - 0.5) / 0.02));
      css(transitRef.current, "opacity", r3(k));
      css(transitRef.current, "transform", `translate3d(${((1 - k) * 30).toFixed(1)}px,0,0)`);
    }
  };
  const paintRef = useRef(paint);
  useEffect(() => {
    paintRef.current = paint;
  });

  /** tells the engine where the copy really is, so every scene is framed around it */
  const measure = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    layoutRef.current = { portrait: h >= w, floating: w > h && w >= 900 && h > 560 };
    nodeHalf.current = nodeRefs.current.map((el) => (el?.offsetWidth ?? 0) / 2);
    const hint = hintRef.current;
    const copy = blockRefs.current.map((el, i) => {
      if (!el) return [];
      const text = copyRect(stage, el, el.querySelectorAll(".gd-kicker,.gd-title,.gd-body"));
      const actions = copyRect(stage, el, el.querySelectorAll(".gd-node-list,.gd-ctas"));
      const arrow = i === 0 && hint ? copyRect(stage, hint, [hint]) : null;
      const rects = [text, actions, arrow].filter((r): r is Rect => !!r);
      // stacked layouts: treat copy as a full-width band so the scene stays centred
      const align = CHAPTERS[i].align;
      const stacked = h >= w || (h > 560 && (align === "center" || align === "bottom" || CHAPTERS[i].mode === "finale"));
      return stacked ? rects.map((r) => ({ ...r, l: 0, r: w })) : rects;
    });
    const top = (document.querySelector("header")?.offsetHeight ?? 72) + 12;
    const side = Math.max(12, w * 0.025);
    engineRef.current?.setLayout({ safe: { l: side, t: top, r: w - side, b: h - 64 }, copy });
  };
  const measureRef = useRef(measure);
  useEffect(() => {
    measureRef.current = measure;
  });

  /* ----------------------- engine + scroll wiring ---------------------- */
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    let disposed = false;
    let engine: JourneyEngine | null = null;
    let inView = true;
    let io: IntersectionObserver | null = null;
    const progress = { v: 0 };

    ScrollTrigger.config({ ignoreMobileResize: true });
    const lenis = reduced
      ? null
      : new Lenis({ lerp: 0.075, smoothWheel: true, wheelMultiplier: 0.85, touchMultiplier: 1.15, autoRaf: false });
    lenisRef.current = lenis;
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;
    // single frame clock: Lenis scrolls → ScrollTrigger updates → engine renders → DOM paints
    const tick = (time: number, deltaMs: number) => {
      lenis?.raf(time * 1000);
      engine?.frame(deltaMs);
    };
    if (lenis) lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    let lastW = window.innerWidth;
    let lastP = 0;
    // the single scroll → progress source for the whole experience
    const st = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.v = self.progress;
        if (window.innerWidth === lastW) lastP = self.progress;
        if (engine) engine.setProgress(self.progress);
        else paintRef.current(self.progress);
      },
    });
    progress.v = st.progress;
    lastP = st.progress;

    const onPointer = (e: PointerEvent) => engine?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    let resizeT = 0;
    let keep = -1; // progress to return to after a rotation
    const onResize = () => {
      engine?.resize();
      measureRef.current();
      // only re-measure scroll on real width changes (not the mobile URL bar)
      if (Math.abs(window.innerWidth - lastW) < 2) return;
      lastW = window.innerWidth;
      if (keep < 0) keep = lastP;
      window.clearTimeout(resizeT);
      resizeT = window.setTimeout(() => {
        ScrollTrigger.refresh();
        // the page height changed: stay in the same scene instead of jumping
        if (keep > 0 && keep < 1) {
          const y = st.start + keep * (st.end - st.start);
          lenis?.resize();
          if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
          else window.scrollTo({ top: y, behavior: "instant" });
        }
        keep = -1;
      }, 150);
    };
    const onVisibility = () => {
      if (!engine) return;
      if (document.hidden) engine.stop();
      else if (inView) engine.start();
    };

    const boot = async () => {
      const probe = document.createElement("canvas");
      if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
        setNoWebGL(true);
        setReady(true);
        return;
      }
      try {
        await Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1500))]);
      } catch {
        /* ignore */
      }
      const [{ JourneyEngine }, { loadBrand }] = await Promise.all([import("./engine"), import("./brand")]);
      if (disposed) return;
      await loadBrand(); // logo artwork is painted into the 3D screens
      if (disposed) return;
      try {
        engine = new JourneyEngine(canvas, {
          // a phone in either orientation: lighter textures, sharper pixel ratio
          mobile: Math.min(window.innerWidth, window.innerHeight) < 600 && window.matchMedia("(pointer: coarse)").matches,
          reducedMotion: reduced,
          onFrame: (p) => paintRef.current(p),
        });
      } catch (err) {
        console.error("[GodigitifyJourney] WebGL init failed", err);
        setNoWebGL(true);
        setReady(true);
        return;
      }
      engineRef.current = engine;
      measureRef.current();
      if (process.env.NODE_ENV !== "production") (window as unknown as { __journey?: JourneyEngine }).__journey = engine;
      engine.snap(progress.v);
      engine.start();
      setReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          if (inView && !document.hidden) engine?.start();
          else engine?.stop();
        },
        { rootMargin: "100px" }
      );
      io.observe(root);
    };
    boot();

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    paintRef.current(progress.v);

    return () => {
      disposed = true;
      st.kill();
      io?.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(resizeT);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
      engine?.destroy();
      engineRef.current = null;
    };
  }, [reduced]);


  return (
    <section
      ref={rootRef}
      id="journey"
      aria-label="From nothing to something extraordinary — how Godigitify builds digital products"
      className="gd-journey relative w-full"
      style={{ background: "rgb(var(--bg-rgb))" }}
    >
      <style>{JOURNEY_CSS}</style>
      <div ref={stageRef} className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {noWebGL && <div className="gd-fallback absolute inset-0" aria-hidden="true" />}

        {CHAPTERS.map((c, i) => {
          const Heading = i === 0 ? "h1" : "h2";
          const cls = c.mode === "vertical" ? `gd-v gd-${c.align}` : c.mode === "horizontal" ? "gd-h" : "gd-finale";
          return (
            <div
              key={c.id}
              ref={(el) => {
                blockRefs.current[i] = el;
              }}
              className={`gd-block ${cls} gd-ch-${c.id}`}
              style={{ opacity: i === 0 ? 1 : 0 }}
            >
              <div className="gd-inner">
                <p className="gd-kicker">{i === 0 ? "Godigitify" : c.code}</p>
                <Heading className="gd-title">{c.title}</Heading>
                {c.body && <p className="gd-body">{c.body}</p>}
                {c.id === "next" && (
                  <ul className="gd-node-list" aria-hidden="true">
                    {FINALE_NODES.map((n) => {
                      const Icon = NODE_ICONS[n.icon];
                      return (
                        <li key={n.id}>
                          <span className="gd-node-ic">
                            <Icon className="h-3.5 w-3.5" aria-hidden />
                          </span>
                          {n.label}
                        </li>
                      );
                    })}
                  </ul>
                )}
                {c.id === "next" && (
                  <div className="gd-ctas">
                    <Link href="/contact" className="gd-btn gd-btn-primary">
                      Start Your Project <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href="/products" className="gd-btn gd-btn-ghost">
                      Explore Our Capabilities <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <ul className="gd-nodes" aria-label="What we build">
          {FINALE_NODES.map((n, i) => {
            const Icon = NODE_ICONS[n.icon];
            return (
              <li key={n.id}>
                <div
                  ref={(el) => {
                    nodeRefs.current[i] = el;
                  }}
                  className="gd-node"
                  style={{ opacity: 0, visibility: "hidden" }}
                >
                  <span className="gd-node-ic">
                    <Icon className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  {n.label}
                </div>
              </li>
            );
          })}
        </ul>

        <div ref={hintRef} className="gd-hint" aria-hidden="true">
          <ArrowDown className="h-4 w-4 gd-bob" />
        </div>

        <div ref={transitRef} className="gd-transit" aria-hidden="true">
          <span>Entering the product</span>
          <ArrowRight className="h-4 w-4" />
        </div>

        <div className="gd-chrome" aria-hidden="true">
          <span ref={chromeLabelRef}>00 — Idea</span>
          <div className="gd-bar">
            <div ref={chromeBarRef} />
          </div>
        </div>


        <div className={`gd-loader ${ready ? "is-done" : ""}`} aria-hidden={ready} role="status">
          <Image src="/logo/GodigitifyColoredLogo.png" alt="" width={200} height={48} className="h-9 w-auto" />
          <div className="gd-loader-bar">
            <div />
          </div>
          <span className="sr-only">Loading experience</span>
        </div>
      </div>
    </section>
  );
}

const JOURNEY_CSS = `
.gd-journey{height:${JOURNEY_HEIGHT_VH.desktop}vh;--ink-rgb:11,31,58;--bg-rgb:237,236,232;--accent:#5B2D90;color:rgb(var(--ink-rgb))}
.gd-fallback{background:radial-gradient(60% 50% at 50% 55%,rgba(91,45,144,.28),transparent 70%)}
.gd-block{position:absolute;z-index:5;will-change:opacity,transform;color:rgb(var(--ink-rgb))}
.gd-kicker{font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.22em;text-transform:uppercase;color:var(--accent);margin-bottom:20px;display:flex;align-items:center;gap:12px}
.gd-kicker::after{content:"";width:28px;height:1px;background:currentColor;opacity:.6}
.gd-title{font-weight:500;letter-spacing:-.042em;line-height:1;font-size:clamp(2.4rem,4.4vw,4.6rem);text-wrap:balance;text-shadow:0 1px 24px rgba(var(--bg-rgb),.6)}
.gd-body{margin-top:18px;font-size:clamp(1rem,1.15vw,1.12rem);line-height:1.5;color:rgba(var(--ink-rgb),.62);max-width:34ch;text-shadow:0 1px 18px rgba(var(--bg-rgb),.8)}
/* vertical chapters */
.gd-center{left:50%;top:clamp(110px,16vh,170px);width:min(900px,88vw);margin-left:calc(min(900px,88vw)/-2);text-align:center}
.gd-center .gd-inner{display:flex;flex-direction:column;align-items:center}
.gd-center .gd-kicker::before{content:"";width:28px;height:1px;background:currentColor;opacity:.6}
.gd-center .gd-title{font-size:clamp(2.8rem,6.6vw,7rem);max-width:12ch}
.gd-left,.gd-right,.gd-h{top:calc(50% + 20px);translate:0 -50%}
.gd-left{left:clamp(24px,7vw,128px);width:min(460px,34vw)}
.gd-right{right:clamp(24px,7vw,128px);width:min(460px,34vw)}
.gd-bottom{left:50%;bottom:clamp(48px,9vh,100px);width:min(900px,88vw);margin-left:calc(min(900px,88vw)/-2);text-align:center}
.gd-bottom .gd-inner{display:flex;flex-direction:column;align-items:center}
.gd-bottom .gd-kicker::before{content:"";width:28px;height:1px;background:currentColor;opacity:.6}
/* horizontal chapters: positioned by translate3d from the world anchor */
.gd-h{left:clamp(24px,7vw,128px);width:min(400px,30vw)}
.gd-h .gd-title{font-size:clamp(2rem,3vw,3.2rem)}
.gd-h .gd-body{font-size:15px;margin-top:10px}
/* finale */
.gd-finale{left:50%;top:clamp(96px,13vh,140px);bottom:clamp(40px,7vh,80px);width:min(1000px,92vw);margin-left:calc(min(1000px,92vw)/-2);text-align:center}
.gd-finale .gd-inner{display:flex;flex-direction:column;align-items:center;height:100%}
.gd-finale .gd-ctas{margin-top:auto}
.gd-finale .gd-kicker::before{content:"";width:28px;height:1px;background:currentColor;opacity:.6}
.gd-finale .gd-title{font-size:clamp(2.8rem,6.4vw,6.8rem);max-width:13ch}
.gd-finale .gd-body{font:500 12px/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.2em;text-transform:uppercase;max-width:none;margin-top:22px}
.gd-ctas{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:30px}
.gd-btn{display:inline-flex;align-items:center;gap:10px;padding:15px 24px;border-radius:999px;font-size:14px;font-weight:500;transition:transform .3s cubic-bezier(.16,1,.3,1),background .3s,border-color .3s}
.gd-btn:hover{transform:translateY(-2px)}
.gd-btn:focus-visible{outline:2px solid #B79BF0;outline-offset:3px}
.gd-btn-primary{background:#fff;color:#0B1F3A}
.gd-btn-primary:hover{background:#EDE6FA}
.gd-btn-ghost{border:1px solid rgba(255,255,255,.28);color:#fff}
.gd-btn-ghost:hover{border-color:#B79BF0}
.gd-hint{position:absolute;left:50%;bottom:clamp(20px,4vh,40px);margin-left:-22px;z-index:6;width:44px;height:44px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:1px solid rgba(var(--ink-rgb),.18);color:rgba(var(--ink-rgb),.7)}
.gd-bob{animation:gdBob 1.8s ease-in-out infinite}
@keyframes gdBob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}
.gd-nodes{position:absolute;inset:0;z-index:5;pointer-events:none;list-style:none}
.gd-node{position:absolute;left:0;top:0;margin:16px 0 0 0;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;background:rgba(14,18,36,.86);border:1px solid rgba(201,182,242,.28);color:#fff;font-size:13px;font-weight:500;letter-spacing:-.005em;white-space:nowrap;translate:-50% 0;will-change:transform,opacity}
.gd-node-list{display:none}
.gd-node-ic{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#5B2D90;color:#fff}
.gd-transit{position:absolute;left:50%;bottom:clamp(56px,9vh,96px);translate:-50% 0;white-space:nowrap;z-index:6;display:flex;align-items:center;gap:12px;padding:12px 18px;border-radius:999px;border:1px solid rgba(var(--ink-rgb),.2);font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.18em;text-transform:uppercase;color:rgb(var(--ink-rgb));opacity:0;pointer-events:none}
.gd-chrome{position:absolute;left:clamp(28px,7vw,128px);bottom:clamp(22px,4vh,40px);z-index:6;display:flex;align-items:center;gap:14px;font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(var(--ink-rgb),.5)}
.gd-bar{width:96px;height:1px;background:rgba(var(--ink-rgb),.15);overflow:hidden}
.gd-bar>div{height:100%;background:var(--accent);transform-origin:0 50%;transform:scaleX(0)}
.gd-loader{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:#EDECE8;transition:opacity .9s cubic-bezier(.16,1,.3,1),visibility .9s}
.gd-loader.is-done{opacity:0;visibility:hidden}
.gd-loader-bar{width:120px;height:1px;background:rgba(11,31,58,.15);overflow:hidden}
.gd-loader-bar>div{width:40%;height:100%;background:#5B2D90;animation:gdLoad 1.1s cubic-bezier(.65,0,.35,1) infinite}
@keyframes gdLoad{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
/* portrait, any width: scene above, copy below (matches layoutRef in measure()) */
@media (orientation:portrait){
  .gd-journey{height:${JOURNEY_HEIGHT_VH.mobile}vh}
  .gd-left,.gd-right,.gd-bottom,.gd-h{left:clamp(20px,6vw,72px);right:clamp(20px,6vw,72px);top:auto;width:auto;margin:0;translate:none;bottom:clamp(88px,11vh,150px);text-align:left;transform:none!important}
  .gd-left::before,.gd-right::before,.gd-bottom::before,.gd-h::before{content:"";position:absolute;inset:-36px -72px -160px;z-index:-1;background:linear-gradient(180deg,transparent,rgba(var(--bg-rgb),.94) 60px)}
  .gd-bottom .gd-inner{align-items:flex-start}
  .gd-bottom .gd-kicker::before{display:none}
  .gd-title,.gd-h .gd-title{font-size:clamp(1.9rem,7.4vw,4rem)}
  .gd-body,.gd-h .gd-body{font-size:clamp(.95rem,2.3vw,1.35rem);margin-top:14px}
  .gd-kicker{margin-bottom:14px}
  .gd-center{top:clamp(92px,13vh,180px)}
  .gd-center .gd-title,.gd-finale .gd-title{font-size:clamp(2.2rem,10.5vw,6rem)}
  .gd-finale{top:clamp(88px,11vh,160px);bottom:clamp(88px,11vh,150px)}
  .gd-finale .gd-body{font-size:clamp(9px,2.35vw,14px);letter-spacing:.12em}
  .gd-hint{bottom:88px}
  .gd-transit,.gd-nodes{display:none}
  .gd-node-list{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;width:100%;max-width:440px;list-style:none}
  .gd-node-list li{display:flex;align-items:center;gap:8px;padding:6px 10px 6px 6px;border-radius:999px;background:rgba(14,18,36,.72);border:1px solid rgba(201,182,242,.28);color:#fff;font-size:12.5px;font-weight:500}
  .gd-finale .gd-ctas{margin-top:18px}
  .gd-chrome{left:clamp(20px,6vw,72px);bottom:24px}
}
@media (orientation:portrait) and (max-width:430px){.gd-bar{width:28px}}
/* short portrait phones: tighter copy so the scene keeps its share */
@media (orientation:portrait) and (max-height:680px){
  .gd-title,.gd-h .gd-title{font-size:1.65rem}
  .gd-center .gd-title,.gd-finale .gd-title{font-size:2rem}
  .gd-body,.gd-h .gd-body{font-size:14px;margin-top:8px}
  .gd-kicker{margin-bottom:10px}
  .gd-center{top:84px}
  .gd-finale{top:82px;bottom:80px}
  .gd-finale .gd-body{margin-top:10px}
  .gd-finale .gd-node-list{display:none}
  .gd-finale .gd-ctas{gap:8px}
  .gd-btn{padding:11px 18px;font-size:13px}
  .gd-hint{display:none}
}
/* landscape phones and very short windows: copy left, scene right, on every chapter */
@media (orientation:landscape) and (max-height:560px){
  .gd-center,.gd-bottom,.gd-finale,.gd-left,.gd-right,.gd-h{left:max(24px,env(safe-area-inset-left));right:auto;top:calc(50% + 24px);bottom:auto;width:38vw;margin:0;translate:0 -50%;text-align:left}
  .gd-center .gd-inner,.gd-bottom .gd-inner,.gd-finale .gd-inner{align-items:flex-start;height:auto}
  .gd-center .gd-kicker::before,.gd-bottom .gd-kicker::before,.gd-finale .gd-kicker::before{display:none}
  .gd-title,.gd-h .gd-title,.gd-center .gd-title,.gd-finale .gd-title{font-size:clamp(1.4rem,7.4vh,2.4rem)}
  .gd-body,.gd-h .gd-body{font-size:14px;line-height:1.4;margin-top:8px}
  .gd-finale .gd-body{font-size:9px;letter-spacing:.1em;margin-top:10px}
  .gd-kicker{margin-bottom:10px}
  .gd-finale .gd-ctas{justify-content:flex-start;gap:8px;margin-top:14px}
  .gd-btn{padding:9px 15px;font-size:12.5px}
  .gd-hint,.gd-transit,.gd-nodes{display:none}
  .gd-chrome{left:max(24px,env(safe-area-inset-left));bottom:12px}
}
@media (prefers-reduced-motion:reduce){.gd-bob,.gd-loader-bar>div{animation:none}}
`;
