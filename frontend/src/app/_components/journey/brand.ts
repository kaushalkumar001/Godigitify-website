/**
 * The real Godigitify logo files, drawn onto the journey's canvas textures.
 * Call `loadBrand()` once before the engine is constructed.
 */
type Variant = "color" | "white";
type Part = "full" | "mark";

const SRC: Record<Variant, string> = {
  color: "/logo/GodigitifyColoredLogo.png",
  white: "/logo/GodigitifyCropWhite-logo.png",
};
/** artwork bounds inside each PNG (they carry transparent margins): x, y, w, h */
const CROP: Record<Variant, Record<Part, [number, number, number, number]>> = {
  color: { full: [98, 15, 1209, 307], mark: [98, 15, 263, 307] },
  white: { full: [98, 24, 1209, 308], mark: [98, 24, 264, 308] },
};
const images: Partial<Record<Variant, HTMLImageElement>> = {};

export async function loadBrand() {
  await Promise.all(
    (Object.keys(SRC) as Variant[]).map(
      (v) =>
        new Promise<void>((done) => {
          if (images[v]) return done();
          const img = new Image();
          const timer = setTimeout(done, 4000); // never block the page on a logo
          img.onload = () => {
            images[v] = img;
            clearTimeout(timer);
            done();
          };
          img.onerror = () => {
            clearTimeout(timer);
            done();
          };
          img.src = SRC[v];
        })
    )
  );
}

export const logoWidth = (variant: Variant, part: Part, h: number) => (CROP[variant][part][2] / CROP[variant][part][3]) * h;

/** draws the logo with its top-left at x,y and the given height */
export function drawLogo(c: CanvasRenderingContext2D, variant: Variant, part: Part, x: number, y: number, h: number) {
  const w = logoWidth(variant, part, h);
  const img = images[variant];
  c.save();
  if (img) {
    c.imageSmoothingQuality = "high";
    const [sx, sy, sw, sh] = CROP[variant][part];
    c.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  } else if (part === "full") {
    c.fillStyle = variant === "white" ? "#fff" : "#0B1F3A";
    c.font = `600 ${h * 0.6}px "Clarkson", Arial, sans-serif`;
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("Godigitify", x, y + h / 2, w);
  }
  c.restore();
}

/** same, centred on cx,cy */
export function drawLogoCentered(c: CanvasRenderingContext2D, variant: Variant, part: Part, cx: number, cy: number, h: number) {
  drawLogo(c, variant, part, cx - logoWidth(variant, part, h) / 2, cy - h / 2, h);
}
