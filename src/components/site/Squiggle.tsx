import type { CSSProperties } from "react";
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
      "M 72 -70 C 56 40, 48 122, 104 160 C 150 192, 202 140, 252 110 C 302 80, 362 100, 364 150",
      "M 364 150 C 364 202, 262 222, 202 252 C 122 292, 88 342, 98 402 C 110 472, 200 532, 400 566",
    ],
  },
  /** Petit ruban d'angle — coin haut-droit : entre par le haut, sort par le bord droit */
  corner: {
    w: 300,
    h: 300,
    layers: ["M 70 -70 C 72 50, 136 104, 192 72 C 246 42, 256 142, 380 150"],
  },
} as const;

const TONES = {
  /** Ruban jaune de la bannière, ombre orange */
  amber: { main: "stroke-brand-amber", shadow: "stroke-brand-orange" },
  yellow: { main: "stroke-brand-yellow", shadow: "stroke-brand-orange" },
  /** STABILITÉ : ruban orange, ombre jaune clair */
  orange: { main: "stroke-brand-orange", shadow: "stroke-brand-cream" },
  rose: { main: "stroke-brand-rose", shadow: "stroke-brand-orange" },
} as const;

export type SquiggleVariant = keyof typeof SHAPES;
export type SquiggleTone = keyof typeof TONES;

interface SquiggleProps {
  variant?: SquiggleVariant;
  /** Miroir pour changer de coin : x = gauche/droite, y = haut/bas */
  flip?: "x" | "y" | "xy";
  tone?: SquiggleTone | undefined;
  className?: string;
  style?: CSSProperties;
  strokeWidth?: number;
  animated?: boolean;
}

export function Squiggle({
  variant = "corner",
  flip,
  tone = "amber",
  className,
  style,
  strokeWidth = 44,
  animated = false,
}: SquiggleProps) {
  // Repli sûr si une ancienne forme ou couleur (ex. « wave ») est encore demandée
  const shape = (SHAPES as Record<string, (typeof SHAPES)[SquiggleVariant]>)[variant] ?? SHAPES.corner;
  const colors = (TONES as Record<string, (typeof TONES)[SquiggleTone]>)[tone] ?? TONES.amber;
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
      viewBox={`0 0 ${shape.w} ${shape.h}`}
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none h-auto overflow-visible", className)}
      style={style}
    >
      {shape.layers.map((d, i) => {
        const anim = animated ? { animationDelay: `${i * 0.8}s` } : undefined;
        const common = {
          d,
          transform: geometry,
          strokeWidth,
          strokeLinecap: "round" as const,
          strokeLinejoin: "round" as const,
          pathLength: 1,
          style: anim,
        };
        return (
          <g key={d}>
            <g transform={`translate(${-offset} ${offset})`}>
              <path {...common} className={cn(colors.shadow, animated && "animate-draw")} />
            </g>
            <path {...common} className={cn(colors.main, animated && "animate-draw")} />
          </g>
        );
      })}
    </svg>
  );
}
