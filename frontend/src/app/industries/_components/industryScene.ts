import * as THREE from "three";
import { fitBox, freeArea, type Box, type StageLayout } from "../../../lib/stageFit";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/**
 * The scroll model on every /industries/[slug] page: a white architectural
 * maquette of the sector with four stations on one path. The station the copy
 * is talking about gets painted in brand colour; the rest stay plain.
 *
 * Progress is measured in beats: 0 = whole model (hero), 1..4 = stations.
 * Everything is procedural, so there are no model or texture downloads.
 *
 * Kept smooth by: merging each station into one mesh per tone, rendering the
 * shadow map once (nothing that casts a shadow moves), building in small steps
 * so the page never freezes, and allocating nothing per frame.
 */

type Tone = "paper" | "main" | "soft" | "warm" | "ink";
const PAINT: Record<Tone, string> = { paper: "#FFFFFF", main: "#5B2D90", soft: "#BFA6EE", warm: "#FFBE9C", ink: "#2A1145" };
const PLAIN: Record<Tone, string> = { paper: "#FFFFFF", main: "#DCD3EA", soft: "#ECE6F5", warm: "#F1ECF7", ink: "#CBBFDD" };
export const SCENE_BG = "#EFEAF6";

const STATIONS: [number, number][] = [
  [-5.7, 1.5],
  [-1.9, -1.7],
  [1.9, 1.6],
  [5.7, -1.5],
];
const BEATS = 4;

const TONES = Object.keys(PAINT) as Tone[];
const colors = (hex: Record<Tone, string>) => Object.fromEntries(TONES.map((t) => [t, new THREE.Color(hex[t])])) as Record<Tone, THREE.Color>;
const PAINT_C = colors(PAINT);
const PLAIN_C = colors(PLAIN);

/** Small modelling helper. y is always the underside of the part. */
class Kit {
  readonly root = new THREE.Group();
  private at: THREE.Object3D = this.root;
  readonly mats: Record<Tone, THREE.MeshLambertMaterial>;
  paint = 1;

  constructor() {
    this.mats = Object.fromEntries(
      TONES.map((t) => [t, new THREE.MeshLambertMaterial({ color: PAINT[t] })])
    ) as Record<Tone, THREE.MeshLambertMaterial>;
  }
  setPaint(k: number) {
    if (k === this.paint) return;
    this.paint = k;
    for (const t of TONES) this.mats[t].color.copy(PLAIN_C[t]).lerp(PAINT_C[t], k);
  }
  /** collapses the hundred-odd parts into one mesh per tone; call before positioning root */
  merge() {
    this.root.updateMatrixWorld(true);
    const parts = new Map<THREE.Material, THREE.BufferGeometry[]>();
    this.root.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      const g = o.geometry as THREE.BufferGeometry;
      g.applyMatrix4(o.matrixWorld);
      g.deleteAttribute("uv");
      // extruded shapes have no index; merging needs all parts to have one
      if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
      const list = parts.get(o.material as THREE.Material);
      if (list) list.push(g);
      else parts.set(o.material as THREE.Material, [g]);
    });
    this.root.clear();
    parts.forEach((list, mat) => {
      const m = new THREE.Mesh(mergeGeometries(list), mat);
      m.castShadow = m.receiveShadow = true;
      this.root.add(m);
      list.forEach((g) => g.dispose());
    });
  }
  private add(geo: THREE.BufferGeometry, tone: Tone, x: number, y: number, z: number) {
    const m = new THREE.Mesh(geo, this.mats[tone]);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    this.at.add(m);
    return m;
  }
  box(w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone) {
    return this.add(new THREE.BoxGeometry(w, h, d), tone, x, y + h / 2, z);
  }
  cyl(r: number, h: number, x: number, y: number, z: number, tone: Tone, top = r) {
    return this.add(new THREE.CylinderGeometry(top, r, h, 28), tone, x, y + h / 2, z);
  }
  ball(r: number, x: number, y: number, z: number, tone: Tone) {
    return this.add(new THREE.SphereGeometry(r, 24, 16), tone, x, y + r, z);
  }
  /** wheel or coin whose flat face looks along z */
  disc(r: number, d: number, x: number, y: number, z: number, tone: Tone) {
    const m = this.add(new THREE.CylinderGeometry(r, r, d, 28), tone, x, y + r, z);
    m.rotation.x = Math.PI / 2;
    return m;
  }
  /** gable roof, ridge along z */
  roof(w: number, h: number, d: number, x: number, y: number, z: number, tone: Tone) {
    return this.shape([[-w / 2, 0], [w / 2, 0], [0, h]], d, x, y, z, tone);
  }
  shape(pts: [number, number][], d: number, x: number, y: number, z: number, tone: Tone) {
    const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
    return this.add(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }), tone, x, y, z - d / 2);
  }
  group(x: number, y: number, z: number, turn: number, build: () => void, scale = 1) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = turn;
    g.scale.setScalar(scale);
    const prev = this.at;
    prev.add(g);
    this.at = g;
    build();
    this.at = prev;
  }
}

/* ---------------------------------------------------------------- props */

const tree = (k: Kit, x: number, z: number, s = 1) => {
  k.cyl(0.06 * s, 0.4 * s, x, 0, z, "ink");
  k.ball(0.34 * s, x, 0.3 * s, z, "soft");
};
const parcel = (k: Kit, x: number, y: number, z: number, s = 0.5) => {
  k.box(s, s * 0.8, s, x, y, z, "warm");
  k.box(s * 0.2, s * 0.8 + 0.01, s + 0.01, x, y, z, "main");
};
const windows = (k: Kit, cols: number, rows: number, w: number, h: number, y: number, z: number, tone: Tone = "soft") => {
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++)
      k.box((w / cols) * 0.55, (h / rows) * 0.5, 0.05, -w / 2 + (w / cols) * (c + 0.5), y + (h / rows) * (r + 0.25), z, tone);
};

const phone = (k: Kit, ui: "calendar" | "id" | "shop" | "listing") =>
  k.group(-0.1, 0, 0, 0.3, () => {
    k.box(1.3, 0.14, 0.9, 0, 0, 0, "soft");
    k.box(1.86, 3.5, 0.2, 0, 0.14, 0, "ink");
    k.box(1.68, 3.3, 0.04, 0, 0.24, 0.1, "paper");
    const z = 0.13;
    if (ui === "calendar") {
      k.box(1.68, 0.62, 0.04, 0, 2.92, z, "main");
      for (let c = 0; c < 4; c++)
        for (let r = 0; r < 4; r++) k.box(0.28, 0.28, 0.05, -0.57 + c * 0.38, 1.2 + r * 0.38, z, c === 2 && r === 2 ? "main" : "soft");
      k.box(1.4, 0.4, 0.06, 0, 0.5, z, "warm");
    } else if (ui === "id") {
      k.box(1.36, 1.2, 0.05, 0, 2.0, z, "soft");
      k.disc(0.24, 0.08, -0.34, 2.46, z + 0.02, "main");
      k.box(0.62, 0.36, 0.08, -0.34, 2.08, z + 0.02, "main");
      k.box(0.44, 0.1, 0.08, 0.36, 2.72, z + 0.02, "ink");
      k.box(0.44, 0.1, 0.08, 0.36, 2.48, z + 0.02, "ink");
      k.box(1.36, 0.2, 0.05, 0, 1.5, z, "soft");
      k.box(1.36, 0.2, 0.05, 0, 1.15, z, "soft");
      k.box(1.36, 0.42, 0.06, 0, 0.5, z, "main");
    } else if (ui === "shop") {
      k.box(1.4, 0.26, 0.05, 0, 3.05, z, "soft");
      for (let c = 0; c < 2; c++)
        for (let r = 0; r < 3; r++) k.box(0.62, 0.7, 0.06, -0.37 + c * 0.74, 0.5 + r * 0.82, z, (["warm", "soft", "main"] as Tone[])[(c + r) % 3]);
    } else {
      k.box(1.4, 1.4, 0.05, 0, 1.86, z, "soft");
      k.box(0.6, 0.5, 0.08, 0, 1.98, z + 0.02, "paper");
      k.roof(0.86, 0.42, 0.08, 0, 2.48, z + 0.02, "main");
      k.box(1.0, 0.14, 0.05, -0.2, 1.5, z, "ink");
      k.box(0.7, 0.12, 0.05, -0.35, 1.24, z, "soft");
      k.box(1.4, 0.42, 0.06, 0, 0.5, z, "main");
    }
  });

const monitor = (k: Kit, ui: "bars" | "map" | "plan") =>
  k.group(0, 0, 0, 0.18, () => {
    k.box(1.3, 0.12, 0.8, 0, 0, 0, "soft");
    k.box(0.26, 0.8, 0.2, 0, 0.1, 0, "ink");
    k.box(3.3, 2.2, 0.18, 0, 0.8, 0, "ink");
    k.box(3.1, 2.0, 0.04, 0, 0.9, 0.09, "paper");
    const z = 0.13;
    if (ui === "bars") {
      [0.5, 0.75, 0.65, 1.05, 1.4].forEach((h, i) => k.box(0.34, h, 0.08, -1.05 + i * 0.52, 1.1, z, i === 4 ? "warm" : i === 3 ? "main" : "soft"));
      k.box(1.0, 0.12, 0.05, -0.85, 2.62, z, "ink");
    } else if (ui === "map") {
      k.box(1.3, 0.8, 0.05, -0.75, 1.9, z, "soft");
      k.box(1.1, 0.7, 0.05, 0.8, 1.1, z, "soft");
      k.box(1.5, 0.09, 0.07, 0, 1.75, z, "main");
      k.box(0.09, 0.6, 0.07, 0.72, 1.2, z, "main");
      ([[-0.75, 1.62], [0.72, 1.05], [0.72, 2.1]] as const).forEach(([x, y], i) => k.disc(0.17, 0.12, x, y, z, i ? "warm" : "main"));
    } else {
      [[0, 1.2, "main"], [0.5, 1.0, "soft"], [0.9, 1.3, "warm"], [1.5, 1.1, "main"]].forEach(([x, w, t], i) =>
        k.box(w as number, 0.26, 0.07, -1.35 + (x as number) + (w as number) / 2, 2.35 - i * 0.42, z, t as Tone)
      );
    }
  });

const rack = (k: Kit, x = 0, z = 0, h = 2.7) => {
  k.box(1.1, h, 1.0, x, 0, z, "ink");
  for (let i = 0; i < Math.floor(h / 0.42); i++) {
    k.box(0.92, 0.26, 0.06, x, 0.16 + i * 0.42, z + 0.5, "soft");
    k.box(0.12, 0.1, 0.09, x + 0.3, 0.24 + i * 0.42, z + 0.52, i % 2 ? "warm" : "main");
  }
};
const house = (k: Kit) => {
  k.box(2.2, 1.5, 1.9, 0, 0, 0, "paper");
  k.roof(2.7, 1.1, 2.2, 0, 1.5, 0, "main");
  k.box(0.5, 0.95, 0.06, -0.45, 0, 0.96, "ink");
  k.box(0.6, 0.55, 0.06, 0.5, 0.55, 0.96, "warm");
  k.box(0.3, 0.8, 0.3, 0.7, 1.9, -0.4, "soft");
  tree(k, 1.55, 0.7);
};
const warehouse = (k: Kit) => {
  k.box(3.2, 1.7, 2.2, 0, 0, -0.3, "paper");
  k.roof(3.5, 0.7, 2.4, 0, 1.7, -0.3, "main");
  [-0.95, 0.05, 1.05].forEach((x, i) => {
    k.box(0.76, 1.05, 0.08, x, 0, 0.82, i === 1 ? "ink" : "soft");
    k.box(0.9, 0.12, 0.3, x, 1.12, 0.92, "warm");
  });
  parcel(k, 0.0, 0, 1.45);
  parcel(k, 0.6, 0, 1.5, 0.42);
  parcel(k, 0.05, 0.4, 1.45, 0.38);
};
const truck = (k: Kit, x: number, z: number, turn: number, s = 1) =>
  k.group(x, 0, z, turn, () => {
    k.box(2.0, 1.25, 1.0, -0.35, 0.34, 0, "main");
    k.box(0.72, 0.9, 0.96, 1.05, 0.34, 0, "warm");
    k.box(0.06, 0.4, 0.78, 1.4, 0.76, 0, "ink");
    k.box(0.36, 0.34, 1.0, 1.12, 0.8, 0, "ink");
    [-0.95, -0.2, 1.05].forEach((w) => [-0.46, 0.46].forEach((d) => k.disc(0.24, 0.16, w, 0, d, "ink")));
  }, s);
const papers = (k: Kit, x: number, z: number) =>
  k.group(x, 0, z, 0.25, () => {
    for (let i = 0; i < 5; i++) k.box(1.5, 0.09, 1.9, i % 2 ? 0.05 : -0.04, i * 0.1, 0, i % 2 ? "soft" : "paper");
    [0.6, 0.35, 0.1, -0.15].forEach((d, i) => k.box(i === 3 ? 0.6 : 1.1, 0.03, 0.09, i === 3 ? -0.25 : 0, 0.49, -d, "ink"));
    k.box(0.62, 0.03, 0.2, 0.3, 0.49, 0.62, "main");
  });
const bank = (k: Kit) => {
  k.box(3.2, 0.2, 2.4, 0, 0, 0, "soft");
  k.box(2.9, 0.2, 2.1, 0, 0.2, 0, "paper");
  k.box(2.4, 1.7, 1.4, 0, 0.4, -0.2, "soft");
  for (let i = 0; i < 5; i++) k.cyl(0.15, 1.7, -1.1 + i * 0.55, 0.4, 0.75, "paper");
  k.box(2.9, 0.24, 2.1, 0, 2.1, 0, "main");
  k.roof(2.9, 0.85, 2.1, 0, 2.34, 0, "main");
  k.disc(0.22, 0.1, 0, 2.48, 1.06, "warm");
};
const gear = (k: Kit, x: number, y: number, z: number, r: number, tone: Tone) =>
  k.group(x, y + r, z, 0, () => {
    k.disc(r * 0.8, 0.3, 0, -r * 0.8, 0, tone);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const t = k.box(r * 0.34, r * 0.34, 0.3, Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88 - r * 0.17, 0, tone);
      t.rotation.z = a;
    }
    k.disc(r * 0.3, 0.36, 0, -r * 0.3, 0, "paper");
  });

/* -------------------------------------------------------------- sectors */

const SECTORS: Record<string, ((k: Kit) => void)[]> = {
  healthcare: [
    (k) => phone(k, "calendar"),
    (k) => {
      k.box(2.0, 2.8, 1.6, 0.2, 0, -0.4, "paper");
      k.box(3.3, 1.2, 1.9, 0, 0, 0, "paper");
      k.box(2.2, 0.14, 1.8, 0.2, 2.8, -0.4, "main");
      k.group(0.2, 0, 0.42, 0, () => windows(k, 3, 2, 1.8, 0.9, 1.25, 0));
      k.box(0.22, 0.62, 0.08, 0.2, 2.12, 0.42, "main");
      k.box(0.62, 0.22, 0.08, 0.2, 2.32, 0.42, "main");
      k.box(0.9, 0.8, 0.06, 0, 0, 0.96, "ink");
      k.box(1.3, 0.1, 0.6, 0, 0.86, 1.15, "warm");
      tree(k, -1.5, 1.3, 0.9);
    },
    (k) => {
      rack(k, -0.9, -0.2);
      k.box(1.7, 0.7, 1.0, 0.75, 0, 0, "paper");
      ([0.25, 0.65, 1.05] as const).forEach((x, i) => {
        k.cyl(0.13, 0.75, x, 0.7, 0.15, "paper");
        k.cyl(0.14, 0.42, x, 0.7, 0.15, (["main", "warm", "soft"] as Tone[])[i]);
      });
      k.box(0.12, 0.95, 0.08, 0.9, 0.7, -0.38, "ink");
      k.box(1.0, 0.75, 0.08, 0.9, 1.6, -0.35, "ink");
      k.box(0.86, 0.6, 0.04, 0.9, 1.68, -0.3, "soft");
    },
    house,
  ],
  fintech: [
    (k) => phone(k, "id"),
    (k) => {
      k.group(-0.4, 0, 0, 0.3, () => {
        k.box(1.5, 2.3, 0.8, 0, 0, 0, "ink");
        k.box(1.2, 0.75, 0.06, 0, 1.35, 0.4, "soft");
        for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) k.box(0.28, 0.2, 0.1, -0.4 + c * 0.4, 0.3 + r * 0.32, 0.4, r === 0 && c === 2 ? "warm" : "paper");
        k.box(0.9, 0.9, 0.05, 0, 2.2, 0, "paper");
      });
      k.group(1.05, 0.02, 0.95, -0.35, () => {
        k.box(1.5, 0.08, 0.95, 0, 0, 0, "main");
        k.box(1.5, 0.03, 0.2, 0, 0.08, -0.26, "ink");
        k.box(0.28, 0.03, 0.22, -0.45, 0.08, 0.12, "warm");
      });
    },
    (k) => {
      rack(k, -1.0, -0.5, 2.3);
      k.group(0.6, 0.15, 0.3, 0.2, () => {
        const s: [number, number][] = [[0, 0], [0.75, 0.65], [1.0, 1.5], [1.0, 2.5], [0, 2.9], [-1.0, 2.5], [-1.0, 1.5], [-0.75, 0.65]];
        k.shape(s, 0.34, 0, 0, 0, "main");
        k.shape(s.map(([a, b]) => [a * 0.78, b * 0.78] as [number, number]), 0.42, 0, 0.32, 0, "soft");
        k.group(-0.1, 1.2, 0.26, 0, () => {
          k.box(0.2, 0.62, 0.1, -0.22, -0.05, 0, "ink").rotation.z = 0.8;
          k.box(0.2, 1.1, 0.1, 0.28, -0.1, 0, "ink").rotation.z = -0.7;
        });
      });
    },
    bank,
  ],
  retail: [
    (k) => phone(k, "shop"),
    (k) => {
      k.box(3.0, 2.1, 1.8, 0, 0, -0.3, "paper");
      k.box(3.1, 0.5, 1.9, 0, 2.1, -0.3, "main");
      k.box(1.3, 0.16, 0.06, 0, 2.27, 0.67, "paper");
      for (let i = 0; i < 6; i++) k.box(0.5, 0.12, 0.8, -1.25 + i * 0.5, 1.45, 0.95, i % 2 ? "paper" : "warm").rotation.x = 0.35;
      k.box(1.2, 1.1, 0.06, -0.7, 0.25, 0.62, "soft");
      k.box(0.7, 1.35, 0.06, 0.75, 0, 0.62, "ink");
      k.box(0.34, 0.5, 0.2, -0.9, 0.3, 0.72, "main");
      tree(k, 1.5, 1.2, 0.8);
    },
    warehouse,
    (k) => {
      k.group(-0.6, 0, -0.6, 0, () => house(k), 0.85);
      truck(k, 0.5, 1.15, 0.12, 0.72);
    },
  ],
  logistics: [
    warehouse,
    (k) => {
      k.box(3.7, 0.05, 1.5, 0, 0, 0.3, "ink");
      for (let i = 0; i < 5; i++) k.box(0.4, 0.02, 0.08, -1.5 + i * 0.75, 0.05, 0.95, "paper");
      truck(k, -0.1, 0.15, 0, 1.1);
      k.cyl(0.06, 1.9, 1.3, 0, -0.9, "ink");
      k.box(1.1, 0.5, 0.1, 1.3, 1.6, -0.9, "warm");
      tree(k, -1.4, -1.0);
    },
    (k) => monitor(k, "map"),
    (k) => {
      house(k);
      parcel(k, -0.4, 0, 1.45, 0.55);
    },
  ],
  education: [
    (k) => phone(k, "calendar"),
    (k) => {
      k.box(3.3, 1.5, 1.6, 0, 0, -0.2, "paper");
      k.box(3.5, 0.16, 1.8, 0, 1.5, -0.2, "main");
      k.box(1.1, 2.5, 1.2, 0, 0, 0.1, "paper");
      k.roof(1.4, 0.8, 1.4, 0, 2.5, 0.1, "main");
      k.disc(0.28, 0.08, 0, 1.75, 0.72, "warm");
      k.box(0.55, 0.95, 0.06, 0, 0, 0.72, "ink");
      [-1.1, 1.1].forEach((x) => k.group(x, 0, 0.62, 0, () => windows(k, 2, 1, 0.95, 1.0, 0.35, 0)));
      tree(k, -1.4, 1.2, 0.8);
      tree(k, 1.4, 1.2, 0.8);
    },
    (k) => {
      papers(k, -0.5, 0.1);
      k.group(1.15, 0, -0.5, -0.2, () => {
        k.box(1.2, 0.3, 0.9, 0, 0, 0, "main");
        k.box(1.1, 0.26, 0.85, 0.04, 0.3, 0, "warm");
        k.box(1.2, 0.34, 0.9, -0.04, 0.56, 0, "soft");
        k.box(1.0, 0.24, 0.8, 0.02, 0.9, 0, "ink");
      });
      const pen = k.cyl(0.08, 1.7, 0.75, 0.05, 1.2, "warm");
      pen.rotation.z = Math.PI / 2;
      pen.rotation.y = 0.5;
      pen.position.y = 0.09;
    },
    (k) => {
      monitor(k, "bars");
      k.group(0.1, 3.0, 0, 0.5, () => {
        k.cyl(0.42, 0.34, 0, 0, 0, "ink");
        k.box(1.3, 0.1, 1.3, 0, 0.34, 0, "main");
        k.box(0.06, 0.5, 0.06, 0.62, -0.1, 0.62, "warm");
      });
    },
  ],
  manufacturing: [
    (k) => monitor(k, "plan"),
    (k) => {
      k.box(3.6, 0.6, 0.95, 0, 0, 0.7, "ink");
      k.box(3.5, 0.08, 0.8, 0, 0.6, 0.7, "soft");
      [-1.3, -0.3, 0.7].forEach((x, i) => k.box(0.5, 0.45, 0.5, x, 0.68, 0.7, i === 2 ? "warm" : "main"));
      k.group(0.4, 0, -0.75, 0, () => {
        k.cyl(0.5, 0.4, 0, 0, 0, "ink");
        k.box(0.36, 1.6, 0.36, 0, 0.35, 0, "main").rotation.z = 0.15;
        k.ball(0.28, -0.12, 1.75, 0, "ink");
        k.group(-0.12, 2.0, 0, 0, () => {
          k.box(0.28, 0.28, 1.35, 0, 0, 0.6, "main").rotation.x = 0.3;
          k.box(0.16, 0.42, 0.16, 0, -0.62, 1.2, "ink");
        });
      });
    },
    (k) => {
      rack(k, -1.05, -0.3, 2.3);
      gear(k, 0.45, 0.1, 0.2, 0.95, "main");
      gear(k, 1.35, 1.6, 0.2, 0.55, "warm");
    },
    (k) => {
      k.box(3.2, 1.4, 2.0, 0, 0, 0, "paper");
      [-1.07, 0, 1.07].forEach((x) => k.shape([[-0.53, 0], [0.53, 0], [0.53, 0.8]], 2.0, x, 1.4, 0, "main"));
      k.cyl(0.24, 3.2, -1.2, 0, -1.3, "warm", 0.18);
      k.cyl(0.24, 2.7, -0.55, 0, -1.3, "soft", 0.18);
      k.box(0.9, 0.95, 0.06, 0.8, 0, 1.01, "ink");
      k.group(-0.6, 0, 1.01, 0, () => windows(k, 3, 1, 1.5, 0.9, 0.35, 0));
    },
  ],
  "real-estate": [
    (k) => phone(k, "listing"),
    house,
    (k) => {
      papers(k, -0.4, 0.1);
      k.group(1.05, 0.02, 0.75, 0.6, () => {
        const ring = new THREE.TorusGeometry(0.34, 0.11, 12, 28);
        const m = k.disc(0.1, 0.1, 0, 0, 0, "warm");
        m.geometry.dispose();
        m.geometry = ring;
        m.position.y = 0.11;
        k.box(0.2, 0.16, 1.2, 0, 0.03, 0.95, "warm");
        k.box(0.4, 0.16, 0.16, 0.2, 0.03, 1.4, "warm");
        k.box(0.3, 0.16, 0.16, 0.16, 0.03, 1.1, "warm");
      });
    },
    (k) => {
      ([[-0.95, 3.0, "paper"], [0.45, 3.8, "main"], [1.45, 2.1, "paper"]] as [number, number, Tone][]).forEach(([x, h, t], i) =>
        k.group(x, 0, i === 1 ? -0.6 : 0.2, 0, () => {
          const w = i === 2 ? 0.85 : 1.2;
          k.box(w, h, 1.2, 0, 0, 0, t);
          windows(k, 3, Math.round(h * 1.6), w * 0.9, h - 0.4, 0.2, 0.61, t === "main" ? "warm" : "soft");
          k.box(w + 0.1, 0.1, 1.3, 0, h, 0, "ink");
        })
      );
      tree(k, 0.4, 1.2, 0.9);
      tree(k, -1.6, 1.3, 0.8);
    },
  ],
  hospitality: [
    (k) => phone(k, "calendar"),
    (k) => {
      k.box(3.7, 0.05, 1.3, 0, 0, -0.5, "soft");
      k.cyl(0.05, 1.5, -0.1, 0, -0.5, "soft");
      k.group(-0.1, 1.7, -0.5, 0.35, () => {
        const f = k.cyl(0.32, 2.5, 0, 0, 0, "paper");
        f.rotation.z = Math.PI / 2;
        f.position.y = 0.32;
        const nose = k.ball(0.32, 1.25, 0, 0, "main");
        nose.scale.x = 1.5;
        k.shape([[-0.35, 0], [0.45, 0], [-0.2, 1.7], [-0.55, 1.7]], 0.08, 0, 0.3, 0, "main").rotation.x = Math.PI / 2;
        k.shape([[-0.35, 0], [0.45, 0], [-0.2, 1.7], [-0.55, 1.7]], 0.08, 0, 0.3, 0, "main").rotation.x = -Math.PI / 2;
        k.shape([[-0.3, 0], [0.4, 0], [-0.2, 0.8], [-0.5, 0.8]], 0.08, -1.0, 0.5, 0, "warm");
      });
      k.group(1.1, 0, 1.0, 0.3, () => {
        k.box(0.85, 1.05, 0.45, 0, 0.08, 0, "main");
        k.box(0.1, 1.06, 0.47, -0.22, 0.08, 0, "warm");
        k.box(0.4, 0.3, 0.06, 0, 1.13, 0, "ink");
      });
    },
    (k) => {
      k.box(2.5, 3.6, 1.4, 0, 0, -0.4, "paper");
      k.group(0, 0, 0.32, 0, () => windows(k, 4, 5, 2.2, 2.4, 1.0, 0));
      for (let i = 0; i < 5; i++) k.box(2.6, 0.06, 0.25, 0, 0.98 + i * 0.48, 0.4, "soft");
      k.box(2.7, 0.2, 1.6, 0, 3.6, -0.4, "main");
      k.box(0.34, 1.9, 0.6, 1.45, 1.5, -0.2, "main");
      k.box(3.2, 0.75, 1.5, 0, 0, 0.3, "paper");
      k.box(1.5, 0.12, 0.8, 0, 0.72, 1.2, "warm");
      k.box(0.9, 0.62, 0.06, 0, 0, 1.06, "ink");
      tree(k, -1.45, 1.4, 0.9);
      tree(k, 1.45, 1.4, 0.9);
    },
    (k) => monitor(k, "bars"),
  ],
};

/* --------------------------------------------------------------- engine */

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};


// the path runs along the front of each plot and crosses where plots meet
const at = (x: number, z: number) => new THREE.Vector3(x, 0.24, z);
const PATH = new THREE.CatmullRomCurve3(
  STATIONS.flatMap(([x, z], n) => [at(x - 1.35, z + 2), at(x, z + 2), at(x + (n < 3 ? 1.35 : 1.7), z + 2)]),
  false,
  "centripetal"
);
/** how far along the path (0..1) it passes a given x */
const uAtX = (curve: THREE.Curve<THREE.Vector3>, x: number) => {
  let best = 0;
  let err = Infinity;
  for (let n = 0; n <= 400; n++) {
    const e = Math.abs(curve.getPointAt(n / 400).x - x);
    if (e < err) [err, best] = [e, n / 400];
  }
  return best;
};

/** soft round shadow for the moving token, so the real shadow map can stay frozen */
const softDot = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d") as CanvasRenderingContext2D;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,.6)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
};
/** lets the browser paint and handle input between build steps */
const breathe = () => new Promise<void>((r) => setTimeout(r, 0));

/** one camera framing per beat: look-at x y z, distance, azimuth, elevation, path position, frame shift */
type View = [x: number, y: number, z: number, d: number, az: number, el: number, u: number, ox: number, oy: number];
/**
 * Slopes for a monotone cubic through the beats. The camera glides through each
 * station without stopping dead or overshooting, so scrolling always moves something.
 */
const slopes = (views: View[]) =>
  views.map((_, n) =>
    views[n].map((v, c) => {
      if (n === 0 || n === views.length - 1) return 0;
      const a = v - views[n - 1][c];
      const b = views[n + 1][c] - v;
      return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
    })
  );
const SPRING = 14; // higher = follows the scroll more tightly
const MAX_DPR = 2;
const MIN_DPR = 1.5;

export class IndustryScene {
  /** settles when the model is built and its first frame is drawn */
  readonly ready: Promise<void>;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(26, 1, 1, 160);
  private kits: Kit[] = [];
  private curve = PATH;
  private marks = [0.02, ...STATIONS.map(([x]) => uAtX(PATH, x))];
  private views: View[] = [];
  private slope: number[][] = [];
  private layout: StageLayout | null = null;
  private trail: THREE.Mesh<THREE.TubeGeometry, THREE.MeshBasicMaterial>;
  private token: THREE.Mesh;
  private tokenShadow: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  private sun = new THREE.DirectionalLight("#ffffff", 2.1);
  private raf = 0;
  private last = 0;
  private target = 0;
  private beat = 0;
  private speed = 0;
  private intro = 1;
  private built = false;
  private disposed = false;
  private look = new THREE.Vector3();
  private dpr = 1;
  private frames = 0;
  private slow = 0;
  private w = 1;
  private h = 1;
  private visible = true;

  constructor(canvas: HTMLCanvasElement, slug: string, private onReady?: () => void, private onBeat?: (beat: number) => void) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false; // drawn once, after the build
    this.scene.background = new THREE.Color(SCENE_BG);

    this.scene.add(new THREE.HemisphereLight("#f3ecff", "#c9b8e8", 2.1));
    this.sun.position.set(-9, 17, 11);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 5;
    this.sun.shadow.normalBias = 0.03;
    Object.assign(this.sun.shadow.camera, { left: -12, right: 12, top: 9, bottom: -9, near: 1, far: 45 });
    this.scene.add(this.sun);

    // only as big as the shadows reach: it is invisible elsewhere but still costs every pixel
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), new THREE.ShadowMaterial({ color: "#47216B", opacity: 0.16 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const track = new THREE.Mesh(new THREE.TubeGeometry(this.curve, 220, 0.05, 8), new THREE.MeshBasicMaterial({ color: "#C6B6DF" }));
    this.trail = new THREE.Mesh(new THREE.TubeGeometry(this.curve, 220, 0.085, 10), new THREE.MeshBasicMaterial({ color: "#5B2D90" }));
    this.token = new THREE.Mesh(new THREE.SphereGeometry(0.24, 28, 20), new THREE.MeshLambertMaterial({ color: "#5B2D90" }));
    this.tokenShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 0.95),
      new THREE.MeshBasicMaterial({ map: softDot(), color: "#47216B", transparent: true, opacity: 0.3, depthWrite: false })
    );
    this.tokenShadow.rotation.x = -Math.PI / 2;
    this.scene.add(track, this.trail, this.tokenShadow, this.token);

    canvas.addEventListener("webglcontextrestored", this.onRestored);
    this.resize();
    this.ready = this.build(slug);
  }

  /** one station per step, then shaders, then the first frame */
  private async build(slug: string) {
    const stations = SECTORS[slug] ?? SECTORS.healthcare;
    for (let i = 0; i < stations.length; i++) {
      await breathe();
      if (this.disposed) return;
      const kit = new Kit();
      kit.box(3.84, 0.16, 4.5, 0, -0.16, 0.2, "paper");
      stations[i](kit);
      kit.merge();
      kit.root.position.set(STATIONS[i][0], 0.2, STATIONS[i][1]);
      this.scene.add(kit.root);
      this.kits.push(kit);
    }
    await this.renderer.compileAsync(this.scene, this.camera);
    if (this.disposed) return;
    this.built = true;
    this.beat = this.target; // open at the current scroll position, don't race to it
    this.renderer.shadowMap.needsUpdate = true;
    this.draw();
    this.onReady?.();
    this.wake();
  }
  private onRestored = () => {
    this.renderer.shadowMap.needsUpdate = true;
    this.draw();
  };

  /** p: 0..1 across the pinned section */
  setProgress(p: number) {
    const safeP = Number.isFinite(p) ? p : 0;
    this.target = Math.min(1, Math.max(0, safeP)) * BEATS;
    this.wake();
  }
  setVisible(on: boolean) {
    this.visible = on;
    if (on) this.wake();
  }
  resize() {
    const el = this.renderer.domElement.parentElement;
    if (!el) return;
    const w = Math.max(1, el.clientWidth);
    const h = Math.max(1, el.clientHeight);
    if (w === this.w && h === this.h && this.views.length) return; // reallocating the canvas is slow
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.frame();
    this.draw();
  }

  /** the page reports where its copy is, once per beat */
  setLayout(layout: StageLayout) {
    this.layout = layout;
    this.frame();
    if (this.raf === 0) this.draw();
  }
  /** fits the whole model (hero) and each station into the screen area the copy leaves free */
  private frame() {
    const { w, h } = this;
    const layout = this.layout ?? { safe: { l: 16, t: 80, r: w - 16, b: h - 24 }, copy: [] };
    const look = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const view = (n: number, box: Box, az: number, el: number, closest: number): View => {
      const area = freeArea(layout.safe, layout.copy[n] ?? [], box[3] / box[4]);
      look.set(box[0], box[1], box[2]);
      dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
      const fit = fitBox(this.camera.fov, w, h, look, dir, box, area, closest);
      return [box[0], box[1], box[2], fit.d, az, el, this.marks[n], fit.ox, fit.oy];
    };
    this.views = [
      view(0, [0, 1.6, 0.1, 7.7, 1.9, 3.6], 0.42, 0.52, 26),
      ...STATIONS.map(([x, z], n) => view(n + 1, [x, 1.75, z + 0.2, 2.1, 1.95, 2.2], n % 2 ? 0.2 : 0.55, 0.36, 17)),
    ];
    this.slope = slopes(this.views);
    this.camera.aspect = w / h;
  }

  private wake() {
    if (this.raf || !this.visible || !this.built) return;
    this.last = 0;
    this.raf = requestAnimationFrame(this.tick);
  }
  /** renders only while something is still moving, then sleeps */
  private tick = (now: number) => {
    this.raf = 0;
    // frame timestamps only: mixing in performance.now() can give a negative step
    const dt = this.last ? Math.min(0.05, Math.max(0, (now - this.last) / 1000)) : 1 / 60;
    this.last = now;
    this.frames++;
    if (dt > 1 / 27) this.slow++;

    // critically damped spring: eases in as well as out, so wheel steps never jerk
    const x = this.beat - this.target;
    const e = Math.exp(-SPRING * dt);
    const c = (this.speed + SPRING * x) * dt;
    this.speed = (this.speed - SPRING * c) * e;
    this.beat = this.target + (x + c) * e;
    this.intro *= Math.exp(-dt * 2.6);
    if (Math.abs(this.target - this.beat) < 0.0005 && Math.abs(this.speed) < 0.004) {
      this.beat = this.target;
      this.speed = 0;
    }
    if (this.intro < 0.002) this.intro = 0;
    this.draw();
    if (this.beat !== this.target || this.intro > 0) {
      if (this.visible) this.raf = requestAnimationFrame(this.tick);
    } else this.adapt();
  };
  /** a device that struggled gets fewer pixels, changed only at rest so it is never a hitch */
  private adapt() {
    if (this.frames < 60) return;
    if (this.slow > this.frames * 0.5 && this.dpr > MIN_DPR) {
      this.dpr = Math.max(MIN_DPR, this.dpr - 0.25);
      this.renderer.setPixelRatio(this.dpr);
      this.draw();
    }
    this.frames = this.slow = 0;
  }

  private draw() {
    if (!this.built) return;
    const b = Math.min(BEATS, Math.max(0, this.beat));
    const i = Math.min(BEATS - 1, Math.floor(b));
    const t = b - i;

    // paint
    const hero = 1 - smooth(0.25, 0.7, b);
    for (let n = 0; n < this.kits.length; n++) {
      const near = 1 - smooth(0.28, 0.72, Math.abs(b - (n + 1)));
      this.kits[n].setPaint(n === 0 && b < 1 ? 1 : Math.max(hero, near));
    }

    // camera
    const lift = i === 0 ? 0 : 0.08 * Math.sin(t * Math.PI) ** 2;
    const d = this.at(3, i, t) * (1 + lift + this.intro * 0.16);
    const az = this.at(4, i, t) + this.intro * 0.35;
    const el = this.at(5, i, t) + lift * 0.6;
    const look = this.look.set(this.at(0, i, t), this.at(1, i, t), this.at(2, i, t));
    this.camera.position.set(
      look.x + Math.sin(az) * Math.cos(el) * d,
      look.y + Math.sin(el) * d,
      look.z + Math.cos(az) * Math.cos(el) * d
    );
    this.camera.setViewOffset(this.w, this.h, -this.at(7, i, t) * this.w, -this.at(8, i, t) * this.h, this.w, this.h);
    this.camera.lookAt(look);

    // path
    const u = this.at(6, i, t);
    this.curve.getPointAt(u, this.token.position).setY(0.46);
    this.tokenShadow.position.set(this.token.position.x + 0.1, 0.215, this.token.position.z - 0.12);
    const count = this.trail.geometry.index?.count ?? 0;
    this.trail.geometry.setDrawRange(0, Math.floor((count * u) / 60) * 60);

    this.renderer.render(this.scene, this.camera);
    this.onBeat?.(b);
  }
  /** channel c of the camera curve, t of the way from beat i to i+1 */
  private at(c: number, i: number, t: number) {
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * this.views[i][c] +
      (t3 - 2 * t2 + t) * this.slope[i][c] +
      (3 * t2 - 2 * t3) * this.views[i + 1][c] +
      (t3 - t2) * this.slope[i + 1][c]
    );
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.visible = false;
    this.disposed = true;
    this.built = false;
    const canvas = this.renderer.domElement;
    canvas.removeEventListener("webglcontextrestored", this.onRestored);
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    this.tokenShadow.material.map?.dispose();
    this.sun.shadow.map?.dispose();
    this.renderer.dispose();
    // hand the GPU context back now, so browsing several sectors never piles them up
    setTimeout(() => !canvas.isConnected && this.renderer.forceContextLoss(), 0);
  }
}
