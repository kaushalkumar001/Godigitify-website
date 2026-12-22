/**
 * Godigitify — "From nothing to something extraordinary."
 * Central timeline. `range` = slice of total scroll progress (0..1).
 * The 3D engine's camera keys and object timings use the same numbers.
 *
 *   VERTICAL  0.00–0.44  creation: seed → structure → intelligence → engineering → assembly
 *   TRANSIT   0.44–0.52  the product slides right, camera follows, product world enters
 *   HORIZONTAL 0.52–0.87 platform → website → mobile → AI inside
 *   FINALE    0.87–1.00  pull back over the whole ecosystem, CTA
 */

export type Mode = "vertical" | "horizontal" | "finale";

export interface Chapter {
  id: string;
  code: string;
  label: string;
  range: [number, number];
  mode: Mode;
  title: string;
  body?: string;
  /** vertical chapters: where the copy sits */
  align?: "center" | "left" | "right" | "bottom";
  /** horizontal chapters: world-space anchor the copy is pinned to */
  anchor?: [number, number, number];
}

export const CHAPTERS: Chapter[] = [
  { id: "seed", code: "00", label: "Idea", range: [0, 0.08], mode: "vertical", align: "center", title: "Ideas deserve better.", body: "From nothing to something extraordinary." },
  { id: "structure", code: "01", label: "Structure", range: [0.08, 0.17], mode: "vertical", align: "left", title: "It starts with structure.", body: "Architecture, flows and data — designed before a line of code." },
  { id: "intelligence", code: "02", label: "Intelligence", range: [0.17, 0.26], mode: "vertical", align: "right", title: "Intelligence meets engineering.", body: "AI woven into the core, not bolted on." },
  { id: "engineering", code: "03", label: "Engineering", range: [0.26, 0.35], mode: "vertical", align: "left", title: "Engineered beyond expectations.", body: "Frontend, backend, APIs and data — built to scale." },
  { id: "assembly", code: "04", label: "Assembly", range: [0.35, 0.45], mode: "vertical", align: "bottom", title: "Everything comes together." },
  { id: "platform", code: "05", label: "Platforms", range: [0.5, 0.615], mode: "horizontal", anchor: [14.4, -1.2, 1.2], title: "SaaS platforms", body: "Dashboards your teams actually use." },
  { id: "website", code: "06", label: "Websites", range: [0.615, 0.7], mode: "horizontal", anchor: [31.4, -1.3, 0.2], title: "Websites", body: "Fast, accessible and built to convert." },
  { id: "mobile", code: "07", label: "Mobile", range: [0.7, 0.785], mode: "horizontal", anchor: [46.6, -1.4, 1.2], title: "Mobile apps", body: "Connected to the same data, in real time." },
  { id: "ai", code: "08", label: "AI inside", range: [0.785, 0.89], mode: "horizontal", anchor: [61.4, -1.5, 2.2], title: "AI inside", body: "Agents, automation and insight in every product." },
  { id: "next", code: "09", label: "What's next", range: [0.89, 1], mode: "finale", title: "Built for what's next.", body: "AI-Enabled. Security-First. Growth-Driven." },
];

/** 0 = light environment, 1 = dark — shared by WebGL and DOM ink */
export function darknessAt(p: number) {
  const s = (a: number, b: number) => {
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  return s(0.14, 0.205) * (1 - s(0.465, 0.505)) + s(0.862, 0.93);
}

/** finale: one labelled node under each product on the connecting line */
export const FINALE_NODES: { id: string; label: string; icon: "dashboard" | "globe" | "phone" | "ai"; at: [number, number, number]; riserTop: number }[] = [
  { id: "platform", label: "SaaS platform", icon: "dashboard", at: [22, -2.54, 2.8], riserTop: -1.3 },
  { id: "website", label: "Website", icon: "globe", at: [38, -2.54, 2.8], riserTop: -1.3 },
  { id: "mobile", label: "Mobile apps", icon: "phone", at: [53, -2.54, 2.8], riserTop: -1.3 },
  { id: "ai", label: "AI layer", icon: "ai", at: [67, -2.54, 2.8], riserTop: -2.2 },
];

export const JOURNEY_HEIGHT_VH = { desktop: 1800, mobile: 1500 };
