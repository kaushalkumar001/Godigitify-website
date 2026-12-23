/**
 * Real-world 3D models + canvas textures for the Godigitify journey.
 * Laptop, phone, tablet, server rack, database, AI chip, browser window,
 * and "tile" helpers that cut one UI texture into separately animated pieces.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { drawLogo, drawLogoCentered } from "./brand";
import { hiDpiCanvas } from "./quality";

export const C = { navy: 0x0b1f3a, purple: 0x5b2d90, lilac: 0x8c5cd6, soft: 0xc9b6f2 };
const FONT = `"Clarkson","Plus Jakarta Sans","Helvetica Neue",Arial,sans-serif`;
const MONO = `"SFMono-Regular",Menlo,Consolas,monospace`;

type Ctx = CanvasRenderingContext2D;

export function canvasTexture(w: number, h: number, draw: (c: Ctx) => void, srgb = true) {
  const [cnv, ctx] = hiDpiCanvas(w, h);
  draw(ctx);
  const t = new THREE.CanvasTexture(cnv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16; // three clamps this to what the GPU supports
  return t;
}

export function rr(c: Ctx, x: number, y: number, w: number, h: number, r: number) {
  const k = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + k, y);
  c.arcTo(x + w, y, x + w, y + h, k);
  c.arcTo(x + w, y + h, x, y + h, k);
  c.arcTo(x, y + h, x, y, k);
  c.arcTo(x, y, x + w, y, k);
  c.closePath();
}

export const phys = (p: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial({ transparent: true, ...p });
export const screenMat = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true });

/* ------------------------------- textures -------------------------------- */

export function driverAppTexture() {
  return canvasTexture(640, 1340, (c) => {
    c.fillStyle = "#F6F5FA";
    c.fillRect(0, 0, 640, 1340);
    const txt = (s: string, x: number, y: number, size: number, col: string, w = 600) => {
      c.font = `${w} ${size}px ${FONT}`;
      c.fillStyle = col;
      c.fillText(s, x, y);
    };
    txt("9:41", 48, 66, 26, "#0B1F3A");
    drawLogo(c, "color", "full", 48, 96, 52);
    txt("Today's route", 48, 214, 50, "#0B1F3A");
    c.save();
    rr(c, 40, 260, 560, 420, 36);
    c.fillStyle = "#E9E4F5";
    c.fill();
    c.clip();
    c.strokeStyle = "rgba(11,31,58,.08)";
    c.lineWidth = 10;
    for (let i = 0; i < 8; i++) {
      c.beginPath();
      c.moveTo(40, 300 + i * 60);
      c.lineTo(600, 260 + i * 70);
      c.stroke();
    }
    c.strokeStyle = "#5B2D90";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(110, 620);
    c.bezierCurveTo(200, 420, 380, 560, 520, 330);
    c.stroke();
    [[110, 620], [300, 500], [520, 330]].forEach(([x, y], i) => {
      c.fillStyle = i === 2 ? "#0B1F3A" : "#fff";
      c.beginPath();
      c.arc(x, y, 20, 0, 7);
      c.fill();
      c.lineWidth = 6;
      c.strokeStyle = "#5B2D90";
      c.stroke();
    });
    c.restore();
    rr(c, 40, 710, 560, 170, 30);
    c.fillStyle = "#0B1F3A";
    c.fill();
    txt("Next stop · 12 min", 80, 780, 26, "rgba(255,255,255,.7)", 500);
    txt("Sector 17, Chandigarh", 80, 836, 36, "#fff");
    ["Deliveries", "On time", "Saved"].forEach((s, i) => {
      rr(c, 40 + i * 190, 910, 170, 150, 26);
      c.fillStyle = "#fff";
      c.fill();
      txt(["18", "96%", "2.1h"][i], 64 + i * 190, 985, 44, "#0B1F3A");
      txt(s, 64 + i * 190, 1030, 20, "#667085", 500);
    });
    rr(c, 40, 1100, 560, 96, 48);
    c.fillStyle = "#5B2D90";
    c.fill();
    txt("Start navigation", 190, 1160, 30, "#fff");
  });
}

export function codeTexture() {
  return canvasTexture(1600, 1000, (c) => {
    c.fillStyle = "#0E1220";
    c.fillRect(0, 0, 1600, 1000);
    c.fillStyle = "#161B2E";
    c.fillRect(0, 0, 1600, 56);
    c.fillRect(0, 56, 260, 944);
    ["#FF5F57", "#FEBC2E", "#28C840"].forEach((col, i) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(30 + i * 28, 28, 9, 0, 7);
      c.fill();
    });
    drawLogoCentered(c, "white", "full", 800, 28, 40);
    c.font = `500 22px ${MONO}`;
    ["src", "  api", "  agents", "  models", "  web", "infra", "tests"].forEach((s, i) => {
      c.fillStyle = i === 2 ? "#C9B6F2" : "#7C86A2";
      c.fillText(s, 26, 110 + i * 40);
    });
    const lines: [string, string][][] = [
      [["export async function ", "#B79BF0"], ["forecast", "#7FD1FF"], ["(account) {", "#D0D6E6"]],
      [["  const ", "#B79BF0"], ["history ", "#D0D6E6"], ["= await ", "#B79BF0"], ["db.orders.since('90d')", "#9EE6B8"]],
      [["  const ", "#B79BF0"], ["plan ", "#D0D6E6"], ["= await ", "#B79BF0"], ["agent.predict(history)", "#FFC285"]],
      [["  await ", "#B79BF0"], ["events.publish(", "#D0D6E6"], ["'forecast.ready'", "#9EE6B8"], [", plan)", "#D0D6E6"]],
      [["  return ", "#B79BF0"], ["plan", "#D0D6E6"]],
      [["}", "#D0D6E6"]],
      [["", ""]],
      [["api.", "#D0D6E6"], ["get", "#7FD1FF"], ["(", "#D0D6E6"], ["'/v1/forecast'", "#9EE6B8"], [", auth, forecast)", "#D0D6E6"]],
    ];
    c.font = `500 30px ${MONO}`;
    lines.forEach((ln, i) => {
      let x = 330;
      c.fillStyle = "#3D4660";
      c.fillText(String(i + 1).padStart(2, " "), 280, 130 + i * 56);
      ln.forEach(([s, col]) => {
        c.fillStyle = col;
        c.fillText(s, x, 130 + i * 56);
        x += c.measureText(s).width;
      });
    });
    c.fillStyle = "#12182A";
    c.fillRect(260, 640, 1340, 360);
    c.font = `500 24px ${MONO}`;
    ["✓ 214 tests passed", "✓ build 41s", "→ deploying api v3.0.0"].forEach((s, i) => {
      c.fillStyle = i === 2 ? "#C9B6F2" : "#9EE6B8";
      c.fillText(s, 300, 700 + i * 44);
    });
    drawLogo(c, "white", "full", 1290, 890, 66);
  });
}

export function rackTexture() {
  return canvasTexture(512, 1024, (c) => {
    c.fillStyle = "#151A28";
    c.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 9; i++) {
      const y = 40 + i * 106;
      c.fillStyle = "#1E2538";
      rr(c, 30, y, 452, 90, 8);
      c.fill();
      if (i === 1) {
        // branded unit
        c.fillStyle = "#5B2D90";
        rr(c, 30, y, 452, 90, 8);
        c.fill();
        drawLogo(c, "white", "full", 60, y + 12, 66);
      }
      for (let k = 0; k < 14 && i !== 1; k++) {
        c.fillStyle = "#2A3350";
        c.fillRect(60 + k * 22, y + 24, 12, 42);
      }
      c.fillStyle = i % 3 ? "#5CE1A2" : "#B79BF0";
      c.beginPath();
      c.arc(420, y + 30, 7, 0, 7);
      c.fill();
      c.fillStyle = "#5CE1A2";
      c.beginPath();
      c.arc(446, y + 30, 7, 0, 7);
      c.fill();
    }
  });
}

export function chipTexture() {
  return canvasTexture(1024, 1024, (c) => {
    c.fillStyle = "#121625";
    c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = "rgba(183,155,240,.35)";
    c.lineWidth = 4;
    for (let i = 0; i < 18; i++) {
      const p = 80 + i * 48;
      c.beginPath();
      c.moveTo(p, 40);
      c.lineTo(p, 200);
      c.lineTo(p + 40, 260);
      c.stroke();
      c.beginPath();
      c.moveTo(p, 984);
      c.lineTo(p, 824);
      c.stroke();
    }
    const g = c.createRadialGradient(512, 512, 40, 512, 512, 300);
    g.addColorStop(0, "#C9B6F2");
    g.addColorStop(0.5, "#5B2D90");
    g.addColorStop(1, "#121625");
    c.fillStyle = g;
    rr(c, 262, 262, 500, 500, 40);
    c.fill();
    drawLogoCentered(c, "white", "mark", 520, 512, 300);
  });
}

export function browserBarTexture(url: string) {
  return canvasTexture(1600, 64, (c) => {
    c.fillStyle = "#F2F3F7";
    c.fillRect(0, 0, 1600, 64);
    ["#FF5F57", "#FEBC2E", "#28C840"].forEach((col, i) => {
      c.fillStyle = col;
      c.beginPath();
      c.arc(32 + i * 26, 32, 8, 0, 7);
      c.fill();
    });
    rr(c, 520, 14, 560, 36, 18);
    c.fillStyle = "#fff";
    c.fill();
    c.fillStyle = "#667085";
    c.font = `500 20px ${FONT}`;
    c.textAlign = "center";
    c.fillText("🔒  " + url, 800, 39);
  });
}

export function assistantTexture() {
  return canvasTexture(1000, 1240, (c) => {
    c.fillStyle = "#FFFFFF";
    rr(c, 0, 0, 1000, 1240, 48);
    c.fill();
    c.fillStyle = "#5B2D90";
    c.beginPath();
    c.arc(90, 92, 40, 0, 7);
    c.fill();
    drawLogoCentered(c, "white", "mark", 91, 92, 44);
    c.fillStyle = "#0B1F3A";
    c.font = `600 40px ${FONT}`;
    c.fillText("Godigitify AI", 156, 88);
    c.fillStyle = "#12B76A";
    c.font = `500 24px ${FONT}`;
    c.fillText("● online · reading live data", 156, 124);
    // user bubble
    rr(c, 300, 190, 640, 120, 30);
    c.fillStyle = "#0B1F3A";
    c.fill();
    c.fillStyle = "#fff";
    c.font = `500 32px ${FONT}`;
    c.fillText("Why did churn rise last week?", 340, 262);
    // AI answer
    rr(c, 60, 350, 880, 470, 30);
    c.fillStyle = "#F4F1FB";
    c.fill();
    c.fillStyle = "#0B1F3A";
    c.font = `500 30px ${FONT}`;
    ["3 enterprise accounts hit failed", "payments after a card-update bug.", "I've retried them and opened a fix."].forEach((s, i) => c.fillText(s, 100, 420 + i * 46));
    // mini chart
    c.strokeStyle = "#5B2D90";
    c.lineWidth = 6;
    c.beginPath();
    [[100, 760], [220, 730], [340, 745], [460, 650], [580, 600], [700, 690], [820, 720], [900, 700]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
    c.fillStyle = "#E04F5F";
    c.beginPath();
    c.arc(580, 600, 12, 0, 7);
    c.fill();
    // action chips
    ["Retry done ✓", "Notify CSM", "Create ticket"].forEach((s, i) => {
      rr(c, 60 + i * 300, 860, 270, 70, 35);
      c.fillStyle = i === 0 ? "#ECFDF3" : "#F2F4F7";
      c.fill();
      c.fillStyle = i === 0 ? "#039855" : "#344054";
      c.font = `500 26px ${FONT}`;
      c.textAlign = "center";
      c.fillText(s, 195 + i * 300, 905);
      c.textAlign = "left";
    });
    rr(c, 60, 1080, 880, 100, 50);
    c.fillStyle = "#F2F4F7";
    c.fill();
    c.fillStyle = "#98A2B3";
    c.font = `400 30px ${FONT}`;
    c.fillText("Ask anything about your business…", 110, 1142);
  });
}

export function insightTexture(title: string, value: string, note: string, up: boolean) {
  return canvasTexture(720, 360, (c) => {
    c.fillStyle = "#fff";
    rr(c, 0, 0, 720, 360, 36);
    c.fill();
    c.fillStyle = "#8C5CD6";
    c.font = `500 22px ${MONO}`;
    c.fillText("AI INSIGHT", 44, 66);
    drawLogo(c, "color", "mark", 620, 36, 62);
    c.fillStyle = "#0B1F3A";
    c.font = `600 36px ${FONT}`;
    c.fillText(title, 44, 130);
    c.font = `600 80px ${FONT}`;
    c.fillStyle = up ? "#039855" : "#5B2D90";
    c.fillText(value, 44, 236);
    c.fillStyle = "#667085";
    c.font = `400 26px ${FONT}`;
    c.fillText(note, 44, 300);
  });
}

export function radialTexture() {
  return canvasTexture(
    256,
    256,
    (c) => {
      const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.4, "rgba(255,255,255,.55)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    },
    false
  );
}

/** horizontal soft-edge mask used by the light "product world" planes */
export function edgeFadeTexture() {
  return canvasTexture(
    1024,
    8,
    (c) => {
      const g = c.createLinearGradient(0, 0, 1024, 0);
      g.addColorStop(0, "rgba(255,255,255,0)");
      g.addColorStop(0.025, "rgba(255,255,255,1)");
      g.addColorStop(1, "rgba(255,255,255,1)");
      c.fillStyle = g;
      c.fillRect(0, 0, 1024, 8);
    },
    false
  );
}

/** a sub-rectangle of a UI texture, in pixel coords of a W×H source */
export function tile(src: THREE.Texture, W: number, H: number, x: number, y: number, w: number, h: number) {
  const t = src.clone();
  t.repeat.set(w / W, h / H);
  t.offset.set(x / W, 1 - (y + h) / H);
  t.needsUpdate = true;
  return t;
}

/* -------------------------------- models -------------------------------- */

export function laptop(screen: THREE.Texture) {
  const g = new THREE.Group();
  const shell = phys({ color: 0xc9ccd6, metalness: 0.9, roughness: 0.28 });
  const base = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.1, 2.2, 4, 0.05), shell);
  base.position.set(0, 0, 1.1);
  const kb = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.0), new THREE.MeshStandardMaterial({ color: 0x23283a, roughness: 0.7, transparent: true }));
  kb.rotation.x = -Math.PI / 2;
  kb.position.set(0, 0.052, 0.85);
  const lid = new THREE.Group();
  const lb = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.05, 0.07, 4, 0.04), phys({ color: 0x10131d, metalness: 0.6, roughness: 0.3 }));
  lb.position.y = 1.02;
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(3.04, 1.9), screenMat(screen));
  sc.position.set(0, 1.04, 0.037);
  lid.add(lb, sc);
  lid.rotation.x = -0.16;
  g.add(base, kb, lid);
  return g;
}

export function phone(screen: THREE.Texture) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.08, 2.2, 0.11, 6, 0.15), phys({ color: 0x10131d, metalness: 0.7, roughness: 0.25, clearcoat: 1 }));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 2.05), screenMat(screen));
  s.position.z = 0.058;
  g.add(body, s);
  return g;
}

export function tablet(screen: THREE.Texture) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(3.3, 2.2, 0.1, 6, 0.14), phys({ color: 0x10131d, metalness: 0.7, roughness: 0.25, clearcoat: 1 }));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(3.12, 1.95), screenMat(screen));
  s.position.z = 0.053;
  g.add(body, s);
  return g;
}

export function serverRack() {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new RoundedBoxGeometry(1.1, 2.4, 1.0, 3, 0.05), phys({ color: 0x1a2032, metalness: 0.7, roughness: 0.35 }));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 2.26), screenMat(rackTexture()));
  f.position.z = 0.505;
  g.add(b, f);
  return g;
}

export function database() {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 0.38, 64),
      phys({ color: i === 1 ? C.purple : 0xffffff, metalness: i === 1 ? 0.3 : 0.1, roughness: 0.25, clearcoat: 1 })
    );
    cyl.position.y = i * 0.44;
    g.add(cyl);
  }
  return g;
}

export function aiChip() {
  const g = new THREE.Group();
  const side = phys({ color: 0x151a2a, metalness: 0.8, roughness: 0.3 });
  const top = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.3, 2.4, 4, 0.08), [side, side, screenMat(chipTexture()), side, side, side]);
  g.add(top);
  const pinM = phys({ color: 0xd8c27a, metalness: 1, roughness: 0.25 });
  const pin = new THREE.BoxGeometry(0.08, 0.06, 0.35);
  for (let s = 0; s < 4; s++)
    for (let i = 0; i < 9; i++) {
      const p = new THREE.Mesh(pin, pinM);
      const o = -1.0 + i * 0.25;
      if (s < 2) p.position.set(o, -0.08, s ? 1.35 : -1.35);
      else {
        p.rotation.y = Math.PI / 2;
        p.position.set(s === 2 ? 1.35 : -1.35, -0.08, o);
      }
      g.add(p);
    }
  return g;
}

/** Browser window: frame + bar; screen content is added by the caller. */
export function browserWindow(w: number, h: number, url: string) {
  const g = new THREE.Group();
  const frame = new THREE.Mesh(new RoundedBoxGeometry(w + 0.12, h + 0.42, 0.1, 4, 0.06), phys({ color: 0xe6e8ee, metalness: 0.2, roughness: 0.3, clearcoat: 1 }));
  frame.position.y = 0.15;
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.3), screenMat(browserBarTexture(url)));
  bar.position.set(0, h / 2 + 0.17, 0.052);
  g.add(frame, bar);
  return g;
}

export function glow(tex: THREE.Texture, color: number, size: number, opacity: number, additive = true) {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending })
  );
  s.material.userData.base = opacity;
  s.scale.setScalar(size);
  return s;
}

export function tubeAlong(points: THREE.Vector3[], color: number, r = 0.022, opacity = 1) {
  const curve = new THREE.CatmullRomCurve3(points);
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, r, 8), new THREE.MeshBasicMaterial({ color, transparent: true, opacity }));
  m.material.userData.base = opacity;
  return { mesh: m, curve };
}
