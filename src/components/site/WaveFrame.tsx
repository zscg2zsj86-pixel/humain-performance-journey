import { cn } from "@/lib/utils";

/**
 * Décor du cadre photo : reprise de la bordure ondulée de la vidéo de présentation.
 * De l'extérieur vers l'intérieur : marge orange, liseré jaune clair, large bande ambre
 * à bord ondulé, fin liseré bordeaux, puis la photo. Le SVG est posé AU-DESSUS de la
 * photo (z-10) pour que la vague recouvre légèrement son bord, comme dans la vidéo.
 */
const W = 340;
const H = 420;

function roundRectPath(x: number, y: number, w: number, h: number, r: number) {
  return `M ${x + r} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} V ${y + h - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x} ${y + h - r} V ${y + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
}

/** Fenêtre ondulée : superellipse (proche d'un rectangle arrondi) dont le bord oscille. */
function wavyWindow(a: number, b: number, amp: number, waves: number, steps = 160) {
  const pts: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const ct = Math.cos(t);
    const st = Math.sin(t);
    const k = 1 + amp * Math.sin(waves * t);
    const x = W / 2 + a * k * Math.sign(ct) * Math.pow(Math.abs(ct), 0.5);
    const y = H / 2 + b * k * Math.sign(st) * Math.pow(Math.abs(st), 0.5);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M ${pts.join(" L ")} Z`;
}

const OUTER = roundRectPath(0, 0, W, H, 42);
const INSET_8 = roundRectPath(8, 8, W - 16, H - 16, 34);
const INSET_16 = roundRectPath(16, 16, W - 32, H - 32, 26);
const WAVE_A = wavyWindow(148, 188, 0.045, 8);
const WAVE_B = wavyWindow(134, 174, 0.045, 8);

export function WaveFrame({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      {/* base orange, visible en marge extérieure */}
      <path d={`${OUTER} ${INSET_8}`} fillRule="evenodd" fill="var(--brand-orange)" />
      {/* liseré jaune clair */}
      <path d={`${INSET_8} ${INSET_16}`} fillRule="evenodd" fill="var(--brand-yellow)" />
      {/* large bande ambre, bord intérieur ondulé */}
      <path d={`${INSET_16} ${WAVE_A}`} fillRule="evenodd" fill="var(--brand-amber)" />
      {/* fin liseré bordeaux le long de la vague */}
      <path d={`${WAVE_A} ${WAVE_B}`} fillRule="evenodd" fill="var(--brand-red)" />
    </svg>
  );
}
