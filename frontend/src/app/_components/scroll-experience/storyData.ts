export interface PortalBeat {
  index: number;
  code: string;
  label: string;
  theme: "light" | "dark";
  bgHex: string;
}

export const PORTAL_BEATS: PortalBeat[] = [
  { index: 0, code: "01", label: "ORIGIN", theme: "light", bgHex: "#EAEAE8" },
  { index: 1, code: "02", label: "ORBIT DISC", theme: "dark", bgHex: "#05050A" },
  { index: 2, code: "03", label: "LAUNCHPAD", theme: "light", bgHex: "#EAEAE8" },
  { index: 3, code: "04", label: "IGNITION", theme: "light", bgHex: "#EAEAE8" },
  { index: 4, code: "05", label: "TRACKING", theme: "light", bgHex: "#EAEAE8" },
  { index: 5, code: "06", label: "VIEWPORTS", theme: "light", bgHex: "#EAEAE8" },
  { index: 6, code: "07", label: "LIVE OPS", theme: "dark", bgHex: "#040409" },
  { index: 7, code: "08", label: "HORIZON", theme: "dark", bgHex: "#030307" },
];
