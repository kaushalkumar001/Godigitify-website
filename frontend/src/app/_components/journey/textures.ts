/**
 * Canvas-2D drawn textures for the Godigitify journey.
 * Everything is procedural: no image downloads, crisp at any DPR.
 */
import * as THREE from "three";
import { drawLogo, drawLogoCentered } from "./brand";
import { hiDpiCanvas } from "./quality";

export const BRAND = {
  navy: "#0B1F3A",
  purple: "#5B2D90",
  purpleLight: "#8C5CD6",
  lilac: "#C9B6F2",
  ink: "#101828",
  paper: "#FFFFFF",
  mist: "#EEF0F5",
  line: "#D5DAE4",
  blue: "#2F6BFF",
};

const FONT = `"Clarkson", "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif`;
const MONO = `"SFMono-Regular", "JetBrains Mono", Menlo, Consolas, monospace`;

type Ctx = CanvasRenderingContext2D;

/** all drawing code uses w×h units; the bitmap itself is `textureScale` times denser */
function canvas(w: number, h: number): [HTMLCanvasElement, Ctx] {
  return hiDpiCanvas(w, h);
}

function toTexture(c: HTMLCanvasElement, renderer?: THREE.WebGLRenderer) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer ? Math.min(16, renderer.capabilities.getMaxAnisotropy()) : 16;
  t.needsUpdate = true;
  return t;
}

function rr(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/* -------------------------------------------------------------------------- */
/*  A tiny "painter" that draws either the finished UI or its wireframe.      */
/* -------------------------------------------------------------------------- */

class Painter {
  constructor(public ctx: Ctx, public wire: boolean) {}

  box(x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient, stroke?: string) {
    const { ctx } = this;
    rr(ctx, x, y, w, h, r);
    if (this.wire) {
      ctx.save();
      ctx.setLineDash([10, 8]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(47,107,255,0.55)";
      ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  /** placeholder (image / chart) — draws an X in wire mode */
  media(x: number, y: number, w: number, h: number, r: number, draw: () => void) {
    const { ctx } = this;
    if (this.wire) {
      this.box(x, y, w, h, r, "");
      ctx.save();
      ctx.strokeStyle = "rgba(47,107,255,0.35)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y + h);
      ctx.moveTo(x + w, y);
      ctx.lineTo(x, y + h);
      ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.save();
    rr(ctx, x, y, w, h, r);
    ctx.clip();
    draw();
    ctx.restore();
  }

  /** Godigitify logo (a dashed box in wire mode) */
  logo(variant: "color" | "white", x: number, y: number, h: number) {
    if (this.wire) this.box(x, y, h * 3.94, h, 8, "");
    else drawLogo(this.ctx, variant, "full", x, y, h);
  }

  text(str: string, x: number, y: number, size: number, color: string, weight = 500, align: CanvasTextAlign = "left") {
    const { ctx } = this;
    ctx.font = `${weight} ${size}px ${FONT}`;
    if (this.wire) {
      const w = ctx.measureText(str).width;
      const bx = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
      ctx.fillStyle = "rgba(16,24,40,0.12)";
      rr(ctx, bx, y - size * 0.78, w, size * 0.82, size * 0.2);
      ctx.fill();
      return;
    }
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(str, x, y);
    ctx.textAlign = "left";
  }
}

function background(ctx: Ctx, w: number, h: number, wire: boolean, fill = "#FFFFFF") {
  ctx.fillStyle = wire ? "#F7F9FD" : fill;
  ctx.fillRect(0, 0, w, h);
  if (wire) {
    ctx.strokeStyle = "rgba(47,107,255,0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }
}

function areaChart(ctx: Ctx, x: number, y: number, w: number, h: number, seed: number, color = BRAND.purple) {
  const pts: [number, number][] = [];
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const v = 0.35 + 0.25 * Math.sin(i * 0.7 + seed) + 0.12 * Math.sin(i * 1.9 + seed * 2) + i * 0.022;
    pts.push([x + (w * i) / n, y + h - v * h]);
  }
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, color + "55");
  g.addColorStop(1, color + "00");
  ctx.beginPath();
  ctx.moveTo(pts[0][0], y + h);
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.lineTo(px, py);
    else {
      const [qx, qy] = pts[i - 1];
      ctx.bezierCurveTo((qx + px) / 2, qy, (qx + px) / 2, py, px, py);
    }
  });
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
  ctx.beginPath();
  pts.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else {
      const [qx, qy] = pts[i - 1];
      ctx.bezierCurveTo((qx + px) / 2, qy, (qx + px) / 2, py, px, py);
    }
  });
  ctx.lineWidth = 4;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function bars(ctx: Ctx, x: number, y: number, w: number, h: number, n: number, seed: number) {
  const bw = (w / n) * 0.56;
  for (let i = 0; i < n; i++) {
    const v = 0.3 + 0.6 * Math.abs(Math.sin(i * 1.3 + seed));
    const bx = x + (w / n) * i + (w / n - bw) / 2;
    ctx.fillStyle = i === n - 3 ? BRAND.purple : "#D9D2EC";
    rr(ctx, bx, y + h - v * h, bw, v * h, 6);
    ctx.fill();
  }
}

/* ------------------------------- UI mockups ------------------------------- */

export function websiteTexture(wire: boolean, r?: THREE.WebGLRenderer) {
  const W = 1600, H = 1000;
  const [c, ctx] = canvas(W, H);
  background(ctx, W, H, wire, "#FBFAFD");
  const p = new Painter(ctx, wire);
  // nav
  p.logo("color", 56, 28, 68);
  ["Products", "Industries", "Insights", "About"].forEach((s, i) => p.text(s, 640 + i * 150, 72, 22, "#475467", 500));
  p.box(1340, 34, 204, 56, 28, BRAND.navy);
  p.text("Contact us", 1442, 70, 22, "#fff", 600, "center");
  // hero
  p.box(56, 160, 210, 40, 20, "#EFE8FA");
  p.text("AI & Automation", 161, 188, 18, BRAND.purple, 600, "center");
  p.text("We digitify", 56, 300, 76, BRAND.navy, 600);
  p.text("possibilities.", 56, 390, 76, BRAND.purple, 600);
  p.text("Technology consulting, AI workflows, cloud modernization", 56, 460, 24, "#667085", 400);
  p.text("and custom software — built around your business.", 56, 494, 24, "#667085", 400);
  p.box(56, 540, 230, 64, 32, BRAND.purple);
  p.text("Start a project", 171, 581, 22, "#fff", 600, "center");
  p.box(306, 540, 200, 64, 32, "#fff", "#D0D5DD");
  p.text("Our work", 406, 581, 22, BRAND.navy, 600, "center");
  // hero visual
  p.media(860, 150, 690, 470, 28, () => {
    const g = ctx.createLinearGradient(860, 150, 1550, 620);
    g.addColorStop(0, "#1A2C52");
    g.addColorStop(1, BRAND.purple);
    ctx.fillStyle = g;
    ctx.fillRect(860, 150, 690, 470);
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    rr(ctx, 920, 220, 420, 260, 18);
    ctx.fill();
    areaChart(ctx, 945, 300, 370, 160, 1.2);
    ctx.font = `600 22px ${FONT}`;
    ctx.fillStyle = BRAND.navy;
    ctx.fillText("Throughput", 945, 266);
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    rr(ctx, 1260, 420, 240, 150, 18);
    ctx.fill();
    drawLogoCentered(ctx, "white", "mark", 1380, 495, 96);
  });
  // feature cards
  ["AI & Automation", "Custom Software", "Cloud & DevOps"].forEach((s, i) => {
    const x = 56 + i * 506;
    p.box(x, 680, 480, 260, 24, "#fff", "#EAECF0");
    p.box(x + 32, 712, 56, 56, 16, i === 1 ? BRAND.navy : BRAND.purple);
    if (!wire) drawLogoCentered(ctx, "white", "mark", x + 60, 740, 32);
    p.text(s, x + 32, 820, 30, BRAND.navy, 600);
    p.text("Composable building blocks that", x + 32, 862, 20, "#667085", 400);
    p.text("adapt to how your teams work.", x + 32, 892, 20, "#667085", 400);
  });
  return toTexture(c, r);
}

export function dashboardTexture(wire: boolean, r?: THREE.WebGLRenderer) {
  const W = 1600, H = 1000;
  const [c, ctx] = canvas(W, H);
  background(ctx, W, H, wire, "#F6F7FB");
  const p = new Painter(ctx, wire);
  // sidebar
  p.box(0, 0, 250, H, 0, BRAND.navy);
  p.logo("white", 28, 38, 48);
  ["Overview", "Pipelines", "Agents", "Customers", "Security", "Settings"].forEach((s, i) => {
    if (i === 0) p.box(20, 128, 210, 52, 12, "rgba(255,255,255,0.12)");
    p.text(s, 50, 162 + i * 64, 21, i === 0 ? "#fff" : "rgba(255,255,255,0.6)", 500);
  });
  // header
  p.text("Overview", 300, 84, 40, BRAND.navy, 600);
  p.text("Live · updated 2s ago", 300, 120, 18, "#667085", 400);
  p.box(1290, 48, 260, 52, 26, "#fff", "#E4E7EC");
  p.text("Last 30 days", 1420, 82, 19, BRAND.navy, 500, "center");
  // KPIs
  const kpis = [
    ["Revenue", "$1.28M", "+12.4%"],
    ["Active users", "48,210", "+8.1%"],
    ["Automation rate", "73%", "+21%"],
    ["Uptime", "99.98%", "SLA"],
  ];
  kpis.forEach(([k, v, d], i) => {
    const x = 300 + i * 318;
    p.box(x, 160, 296, 150, 20, "#fff", "#EAECF0");
    p.text(k, x + 28, 206, 19, "#667085", 500);
    p.text(v, x + 28, 262, 40, BRAND.navy, 600);
    p.text(d, x + 28, 292, 17, "#12B76A", 600);
  });
  // charts
  p.box(300, 340, 820, 400, 20, "#fff", "#EAECF0");
  p.text("Throughput vs. forecast", 330, 388, 22, BRAND.navy, 600);
  p.media(330, 420, 760, 290, 8, () => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(330, 420, 760, 290);
    ctx.strokeStyle = "#F2F4F7";
    ctx.lineWidth = 2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(330, 430 + i * 66);
      ctx.lineTo(1090, 430 + i * 66);
      ctx.stroke();
    }
    areaChart(ctx, 330, 440, 760, 260, 0.4);
    areaChart(ctx, 330, 470, 760, 230, 2.6, "#2F6BFF");
  });
  p.box(1150, 340, 400, 400, 20, "#fff", "#EAECF0");
  p.text("Agent tasks", 1180, 388, 22, BRAND.navy, 600);
  p.media(1180, 420, 340, 290, 8, () => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(1180, 420, 340, 290);
    bars(ctx, 1180, 430, 340, 270, 7, 0.8);
  });
  // table
  p.box(300, 770, 1250, 200, 20, "#fff", "#EAECF0");
  ["Workflow", "Owner", "Status", "Runs"].forEach((s, i) => p.text(s, 330 + i * 300, 816, 18, "#98A2B3", 600));
  const rows = [["Invoice triage", "Finance AI", "Healthy", "12,408"], ["Lead routing", "Sales Ops", "Healthy", "8,932"], ["KYC review", "Risk Agent", "Review", "1,204"]];
  rows.forEach((row, j) => {
    row.forEach((s, i) => {
      if (i === 2) {
        p.box(330 + i * 300, 836 + j * 44, 110, 32, 16, s === "Healthy" ? "#ECFDF3" : "#FFF6ED");
        p.text(s, 385 + i * 300, 858 + j * 44, 16, s === "Healthy" ? "#039855" : "#C4320A", 600, "center");
      } else p.text(s, 330 + i * 300, 860 + j * 44, 19, BRAND.navy, 500);
    });
  });
  return toTexture(c, r);
}

export function mobileTexture(wire: boolean, r?: THREE.WebGLRenderer) {
  const W = 640, H = 1340;
  const [c, ctx] = canvas(W, H);
  background(ctx, W, H, wire, "#F7F6FB");
  const p = new Painter(ctx, wire);
  p.text("9:41", 48, 64, 24, BRAND.navy, 600);
  p.box(500, 46, 92, 24, 12, BRAND.navy);
  p.logo("color", 48, 86, 44);
  p.text("Good morning,", 48, 176, 26, "#667085", 400);
  p.text("Aanya", 48, 226, 46, BRAND.navy, 600);
  p.box(520, 150, 72, 72, 36, "#E9E1F7");
  p.media(40, 260, 560, 300, 36, () => {
    const g = ctx.createLinearGradient(40, 260, 600, 560);
    g.addColorStop(0, BRAND.navy);
    g.addColorStop(1, BRAND.purple);
    ctx.fillStyle = g;
    ctx.fillRect(40, 260, 560, 300);
    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = `500 24px ${FONT}`;
    ctx.fillText("Portfolio value", 80, 320);
    ctx.fillStyle = "#fff";
    ctx.font = `600 62px ${FONT}`;
    ctx.fillText("$24,380", 80, 400);
    ctx.font = `500 22px ${FONT}`;
    ctx.fillStyle = "#A6F4C5";
    ctx.fillText("▲ 4.6% this week", 80, 446);
    areaChart(ctx, 330, 440, 240, 90, 1.7, "#C9B6F2");
  });
  p.text("Quick actions", 48, 640, 28, BRAND.navy, 600);
  ["Send", "Request", "Invest", "More"].forEach((s, i) => {
    p.box(48 + i * 140, 670, 112, 112, 28, i === 0 ? BRAND.purple : "#fff", "#EAECF0");
    p.text(s, 104 + i * 140, 820, 20, "#475467", 500, "center");
  });
  p.text("Activity", 48, 910, 28, BRAND.navy, 600);
  [["Cloud invoice", "-$420"], ["AI credits", "-$96"], ["Client payout", "+$3,200"]].forEach(([a, b], i) => {
    const y = 940 + i * 100;
    p.box(40, y, 560, 84, 22, "#fff", "#EEF0F4");
    p.box(64, y + 18, 48, 48, 14, i === 2 ? "#ECFDF3" : "#F2EDFB");
    p.text(a, 134, y + 52, 23, BRAND.navy, 500);
    p.text(b, 576, y + 52, 23, b.startsWith("+") ? "#039855" : BRAND.navy, 600, "right");
  });
  p.box(40, 1236, 560, 76, 38, BRAND.navy);
  if (!wire) drawLogoCentered(ctx, "white", "mark", W / 2, 1274, 44);
  return toTexture(c, r);
}

export function designSystemTexture(wire: boolean, r?: THREE.WebGLRenderer) {
  const W = 1200, H = 1200;
  const [c, ctx] = canvas(W, H);
  background(ctx, W, H, wire, "#FFFFFF");
  const p = new Painter(ctx, wire);
  p.text("Design System 2.0", 60, 100, 44, BRAND.navy, 600);
  p.text("Tokens · Components · Patterns", 60, 146, 22, "#667085", 400);
  const sw = [BRAND.navy, BRAND.purple, BRAND.purpleLight, "#C9B6F2", "#EEF0F5", "#12B76A"];
  sw.forEach((col, i) => {
    p.box(60 + i * 182, 200, 160, 160, 22, col, col === "#EEF0F5" ? "#D0D5DD" : undefined);
    p.text(col.toUpperCase(), 60 + i * 182, 396, 16, "#667085", 500);
  });
  p.text("Aa", 60, 560, 120, BRAND.navy, 600);
  p.text("Display / 64", 300, 500, 26, BRAND.navy, 600);
  p.text("Heading / 32", 300, 544, 22, "#344054", 500);
  p.text("Body / 16", 300, 580, 18, "#667085", 400);
  p.box(60, 650, 240, 72, 36, BRAND.purple);
  p.text("Primary", 180, 695, 24, "#fff", 600, "center");
  p.box(320, 650, 240, 72, 36, "#fff", "#D0D5DD");
  p.text("Secondary", 440, 695, 24, BRAND.navy, 600, "center");
  p.box(580, 650, 240, 72, 36, BRAND.navy);
  p.text("Dark", 700, 695, 24, "#fff", 600, "center");
  // toggle + input
  p.box(860, 658, 112, 58, 29, BRAND.purple);
  p.box(918, 664, 46, 46, 23, "#fff");
  p.box(60, 770, 760, 78, 18, "#fff", "#D0D5DD");
  p.text("you@company.com", 92, 820, 24, "#98A2B3", 400);
  // card
  p.box(60, 890, 520, 250, 26, "#F9F7FD", "#E9E1F7");
  p.text("Card / elevated", 96, 950, 26, BRAND.navy, 600);
  p.text("Spacing 8 · Radius 12", 96, 990, 20, "#667085", 400);
  p.box(96, 1040, 160, 52, 26, BRAND.navy);
  p.box(620, 890, 520, 250, 26, BRAND.navy);
  p.text("Dark surface", 656, 950, 26, "#fff", 600);
  p.text("Contrast AA ✓", 656, 990, 20, "#C9B6F2", 500);
  return toTexture(c, r);
}

/* ------------------------------ Blueprint ------------------------------ */

export function blueprintTexture(r?: THREE.WebGLRenderer) {
  const S = 2048;
  const [c, ctx] = canvas(S, S);
  ctx.clearRect(0, 0, S, S);
  const ink = (a: number) => `rgba(11,31,58,${a})`;
  // minor grid
  for (let i = 0; i <= S; i += 32) {
    ctx.strokeStyle = ink(i % 256 === 0 ? 0.22 : 0.07);
    ctx.lineWidth = i % 256 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, S);
    ctx.moveTo(0, i);
    ctx.lineTo(S, i);
    ctx.stroke();
  }
  // radial fade so the edge dissolves into the page
  const g = ctx.createRadialGradient(S / 2, S / 2, S * 0.2, S / 2, S / 2, S * 0.5);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(0,0,0,1)");
  ctx.globalCompositeOperation = "destination-out";
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  ctx.globalCompositeOperation = "source-over";
  // construction circles
  ctx.strokeStyle = ink(0.35);
  ctx.lineWidth = 2;
  [180, 360, 540].forEach((rad, i) => {
    ctx.setLineDash(i === 1 ? [14, 10] : []);
    ctx.beginPath();
    ctx.arc(S / 2, S / 2, rad, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  // axis + crosshair
  ctx.strokeStyle = "rgba(91,45,144,0.55)";
  ctx.beginPath();
  ctx.moveTo(S / 2, S / 2 - 640);
  ctx.lineTo(S / 2, S / 2 + 640);
  ctx.moveTo(S / 2 - 640, S / 2);
  ctx.lineTo(S / 2 + 640, S / 2);
  ctx.stroke();
  // dimension line
  ctx.strokeStyle = ink(0.6);
  ctx.beginPath();
  ctx.moveTo(S / 2 - 540, S / 2 + 640);
  ctx.lineTo(S / 2 + 540, S / 2 + 640);
  [S / 2 - 540, S / 2 + 540].forEach((x) => {
    ctx.moveTo(x, S / 2 + 620);
    ctx.lineTo(x, S / 2 + 660);
  });
  ctx.stroke();
  ctx.fillStyle = ink(0.75);
  ctx.font = `500 28px ${MONO}`;
  ctx.textAlign = "center";
  ctx.fillText("SCOPE  1080.00", S / 2, S / 2 + 625);
  ctx.textAlign = "left";
  // corner marks
  const m = 300;
  ctx.strokeStyle = ink(0.5);
  ctx.lineWidth = 3;
  [[m, m, 1, 1], [S - m, m, -1, 1], [m, S - m, 1, -1], [S - m, S - m, -1, -1]].forEach(([x, y, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(x, y + sy * 60);
    ctx.lineTo(x, y);
    ctx.lineTo(x + sx * 60, y);
    ctx.stroke();
  });
  // title block
  ctx.strokeStyle = ink(0.55);
  ctx.lineWidth = 2;
  ctx.strokeRect(S - 760, S - 470, 420, 150);
  ctx.beginPath();
  ctx.moveTo(S - 760, S - 420);
  ctx.lineTo(S - 340, S - 420);
  ctx.stroke();
  ctx.font = `600 26px ${MONO}`;
  ctx.fillStyle = ink(0.85);
  ctx.fillText("GODIGITIFY / PRJ-0001", S - 740, S - 436);
  ctx.font = `400 22px ${MONO}`;
  ctx.fillText("DISCOVERY BLUEPRINT", S - 740, S - 386);
  ctx.fillText("SHEET 02 / 08   REV.A", S - 740, S - 350);
  ctx.font = `400 22px ${MONO}`;
  ctx.fillText("30.7333°N  76.7794°E", 340, 330);
  return toTexture(c, r);
}

/* ------------------------------ Documents ------------------------------ */

export function documentTexture(title: string, kind: number, r?: THREE.WebGLRenderer) {
  const W = 520, H = 680;
  const [c, ctx] = canvas(W, H);
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(11,31,58,0.12)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
  ctx.fillStyle = kind % 2 ? BRAND.purple : BRAND.navy;
  ctx.fillRect(36, 40, 60, 8);
  ctx.font = `600 34px ${FONT}`;
  ctx.fillStyle = BRAND.navy;
  ctx.fillText(title, 36, 100);
  ctx.font = `400 16px ${MONO}`;
  ctx.fillStyle = "#98A2B3";
  ctx.fillText(`DOC-0${kind + 1} · CONFIDENTIAL`, 36, 132);
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = "#E4E7EC";
    rr(ctx, 36, 170 + i * 26, i % 3 === 2 ? 300 : 440, 10, 5);
    ctx.fill();
  }
  ctx.save();
  if (kind % 3 === 0) {
    bars(ctx, 36, 360, 448, 220, 8, kind);
  } else if (kind % 3 === 1) {
    const cx = 160, cy = 470, rad = 100;
    const parts = [0.42, 0.28, 0.18, 0.12];
    const cols = [BRAND.purple, BRAND.navy, BRAND.purpleLight, "#D9D2EC"];
    let a = -Math.PI / 2;
    parts.forEach((pp, i) => {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, rad, a, a + pp * Math.PI * 2);
      ctx.fillStyle = cols[i];
      ctx.fill();
      a += pp * Math.PI * 2;
    });
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = cols[i];
      ctx.fillRect(300, 400 + i * 40, 18, 18);
      ctx.fillStyle = "#E4E7EC";
      rr(ctx, 330, 403 + i * 40, 140, 12, 6);
      ctx.fill();
    }
  } else {
    areaChart(ctx, 36, 380, 448, 200, kind);
  }
  ctx.restore();
  ctx.fillStyle = "#E4E7EC";
  rr(ctx, 36, 620, 220, 10, 5);
  ctx.fill();
  return toTexture(c, r);
}

/* -------------------------------- Labels -------------------------------- */

export interface LabelTex {
  texture: THREE.CanvasTexture;
  aspect: number;
}

export function labelTexture(
  title: string,
  opts: { kicker?: string; color?: string; accent?: string; size?: number; pill?: boolean; pillFill?: string } = {},
  r?: THREE.WebGLRenderer
): LabelTex {
  const size = opts.size ?? 44;
  const color = opts.color ?? BRAND.navy;
  const accent = opts.accent ?? BRAND.purple;
  const [m, mctx] = canvas(8, 8);
  void m;
  mctx.font = `600 ${size}px ${FONT}`;
  const tw = mctx.measureText(title).width;
  mctx.font = `500 ${size * 0.46}px ${MONO}`;
  const kw = opts.kicker ? mctx.measureText(opts.kicker).width : 0;
  const pad = size * 0.6;
  const W = Math.ceil(Math.max(tw, kw) + pad * 2 + (opts.pill ? size * 0.9 : 0));
  const H = Math.ceil(size * (opts.kicker ? 2.3 : 1.7));
  const [c, ctx] = canvas(W, H);
  let x = pad;
  if (opts.pill) {
    rr(ctx, 2, 2, W - 4, H - 4, H / 2);
    ctx.fillStyle = opts.pillFill ?? "rgba(255,255,255,0.92)";
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(pad + size * 0.18, H / 2, size * 0.18, 0, Math.PI * 2);
    ctx.fill();
    x += size * 0.7;
  }
  if (opts.kicker) {
    ctx.font = `500 ${size * 0.46}px ${MONO}`;
    ctx.fillStyle = accent;
    ctx.fillText(opts.kicker, x, size * 0.78);
    ctx.font = `600 ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.fillText(title, x, size * 1.85);
  } else {
    ctx.font = `600 ${size}px ${FONT}`;
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";
    ctx.fillText(title, x, H / 2 + size * 0.04);
  }
  return { texture: toTexture(c, r), aspect: W / H };
}

/** Text printed on the top face of an engineering stack slab. */
export function slabTopTexture(title: string, code: string, dark: boolean, r?: THREE.WebGLRenderer) {
  const W = 1024, H = 640;
  const [c, ctx] = canvas(W, H);
  ctx.clearRect(0, 0, W, H);
  const ink = dark ? "rgba(255,255,255,0.9)" : "rgba(11,31,58,0.85)";
  const faint = dark ? "rgba(255,255,255,0.22)" : "rgba(11,31,58,0.16)";
  ctx.strokeStyle = faint;
  ctx.lineWidth = 2;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.lineTo(x, H - 40);
    ctx.stroke();
  }
  ctx.font = `500 34px ${MONO}`;
  ctx.fillStyle = ink;
  ctx.fillText(code, 70, 100);
  ctx.font = `600 92px ${FONT}`;
  ctx.fillText(title, 70, H - 90);
  return toTexture(c, r);
}

/** Soft radial dot used for particles / glows. */
export function dotTexture(r?: THREE.WebGLRenderer, hard = 0.35) {
  const S = 128;
  const [c, ctx] = canvas(S, S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(hard, "rgba(255,255,255,0.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  const t = toTexture(c, r);
  t.colorSpace = THREE.NoColorSpace;
  return t;
}
