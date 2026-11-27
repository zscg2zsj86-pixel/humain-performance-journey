import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Rubans de la bannière. Chaque forme est dessinée pour un coin : ses deux bouts sortent
 * par les deux bords de ce coin (jamais à l'intérieur de la page). Le conteneur doit être
 * en overflow-hidden et le SVG collé au coin indiqué.
 * Les tracés en plusieurs couches se recouvrent dans l'ordre : au croisement du nœud,
 * l'ombre du brin du dessus passe sur le brin du dessous (comme sur la bannière).
 */
const SHAPES = {
  /** Nœud de la bannière — coin haut-gauche : entre par le bord gauche (en bas), sort par le haut */
  knot: {
    w: 400,
    h: 600,
    layers: [
      "M -70 790 C 0 610, 25 330, 95 178 C 130 122, 172 96, 240 92 C 322 88, 372 116, 362 156 C 352 196, 282 206, 212 200",
      "M 212 200 C 150 196, 110 175, 104 130 C 98 80, 130 32, 200 18 C 270 4, 330 -10, 380 -110",
    ],
  },
  /** Ruban en S de la bannière — coin haut-droit : entre par le haut, sort par le bord droit (en bas) */
  ribbon: {
    w: 300,
    h: 600,
    layers: [
      "M 72 -70 C 56 40, 48 122, 104 160 C 150 192, 202 140, 252 110 C 302 80, 362 100, 364 150 C 364 202, 262 222, 202 252 C 122 292, 88 342, 98 402 C 110 472, 200 532, 400 566",
    ],
  },
  /**
   * Nœud de côté — bord gauche : entre et ressort par le bord gauche (aucun bout visible,
   * même quand deux sections de même couleur se suivent). Le brin du dessus démarre là où
   * le ruban descend vers la gauche, pour que son ombre reste cachée sous lui.
   */
  sideKnot: {
    w: 320,
    h: 560,
    layers: [
      "M -90 600 C 40 560, 170 470, 215 350 C 250 255, 215 160, 140 150 C 105 145, 75 160, 58 185 C 41 210, 45 245, 85 270 C 125 295, 250 330, 285 240 C 320 150, 250 40, -90 -30",
    ],
  },
  /** Ruban de côté — bord droit : entre et ressort par le bord droit */
  sideRibbon: {
    w: 240,
    h: 560,
    layers: ["M 330 -20 C 160 10, 50 90, 70 200 C 90 300, 210 290, 190 390 C 170 480, 60 540, 330 600"],
  },
  /** Petit ruban d'angle — coin haut-droit : entre par le haut, sort par le bord droit */
  corner: {
    w: 300,
    h: 300,
    layers: ["M 70 -70 C 72 50, 136 104, 192 72 C 246 42, 256 142, 380 150"],
  },
} as const;

const TONES = {
  /** Jaune de la marque (#ffbc59) avec son ombre rouge sombre (#a42c12) — tous les rubans du site */
  amber: { main: "stroke-brand-amber", shadow: "stroke-brand-red" },
  yellow: { main: "stroke-brand-amber", shadow: "stroke-brand-red" },
  /** STABILITÉ : ruban orange, ombre jaune clair */
  orange: { main: "stroke-brand-orange", shadow: "stroke-brand-cream" },
  rose: { main: "stroke-brand-rose", shadow: "stroke-brand-orange" },
} as const;

export type SquiggleVariant = keyof typeof SHAPES;
export type SquiggleTone = keyof typeof TONES;

interface SquiggleProps {
  variant?: SquiggleVariant;
  /** Miroir pour changer de coin : x = gauche/droite, y = haut/bas */
  flip?: "x" | "y" | "xy" | undefined;
  tone?: SquiggleTone | undefined;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  animated?: boolean;
}

export function Squiggle({
  variant = "corner",
  flip,
  tone = "yellow",
  className,
  style,
  strokeWidth = 44,
  animated = true,
}: SquiggleProps) {
  // Les rubans se dessinent quand ils arrivent à l'écran (comme en haut de l'accueil)
  const ref = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!animated) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        setSeen(entries.some((e) => e.isIntersecting));
      },
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [animated]);
  const drawClass = animated ? (seen ? "animate-draw" : "draw-wait") : undefined;
  // Repli sûr si une ancienne forme ou couleur (ex. « wave ») est encore demandée
  const shape = (SHAPES as Record<string, (typeof SHAPES)[SquiggleVariant]>)[variant] ?? SHAPES.corner;
  const colors = (TONES as Record<string, (typeof TONES)[SquiggleTone]>)[tone] ?? TONES.yellow;
  const geometry =
    flip === "x"
      ? `translate(${shape.w} 0) scale(-1 1)`
      : flip === "y"
        ? `translate(0 ${shape.h}) scale(1 -1)`
        : flip === "xy"
          ? `translate(${shape.w} ${shape.h}) scale(-1 -1)`
          : undefined;
  // L'ombre reste toujours décalée en bas à gauche, quel que soit le coin.
  const offset = Math.round(strokeWidth * 0.28);
  return (
    <svg
      ref={ref}
      viewBox={variant === "sideKnot" || variant === "sideRibbon" ? `0 -100 ${shape.w} ${shape.h + 240}` : `0 0 ${shape.w} ${shape.h}`}
      preserveAspectRatio={className?.includes("page-ribbon") ? "none" : "xMidYMid meet"}
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none h-auto", variant !== "corner" && "page-squiggle", variant === "sideKnot" || variant === "sideRibbon" ? "overflow-hidden" : "overflow-visible", className)}
      style={style}
    >
      {shape.layers.map((d, i) => {
        const anim = animated ? { animationDelay: `${i * 0.8}s` } : undefined;
        const common = {
          d,
          transform: geometry,
          strokeWidth,
          vectorEffect: variant !== "corner" ? "non-scaling-stroke" as const : undefined,
          strokeLinecap: "round" as const,
          strokeLinejoin: "round" as const,
          pathLength: 1,
          style: anim,
        };
        return (
          <g key={d}>
            <g transform={`translate(${-offset} ${offset})`}>
              <path {...common} className={cn(colors.shadow, drawClass)} />
            </g>
            <path {...common} className={cn(colors.main, drawClass)} />
          </g>
        );
      })}
    </svg>
  );
}
