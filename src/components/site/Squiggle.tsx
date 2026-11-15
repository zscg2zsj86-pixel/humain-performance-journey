import { cn } from "@/lib/utils";

const PATHS = {
  loop: "M -20 290 C 40 220, 90 150, 120 110 C 160 60, 240 40, 250 90 C 260 140, 170 170, 140 130 C 110 90, 200 30, 290 55",
  wave: "M 10 150 C 50 50, 90 50, 110 150 C 130 250, 170 250, 190 150 C 210 50, 250 50, 290 150",
  hook: "M 200 10 C 110 20, 90 95, 160 125 C 235 160, 215 250, 110 292",
  /** Nœud de la bannière (gauche) */
  knot: "M -30 320 C 30 260, 90 210, 150 175 C 230 130, 285 80, 245 40 C 200 0, 110 40, 105 110 C 100 185, 200 200, 245 140 C 275 100, 290 40, 330 -20",
  /** Ruban en S de la bannière (droite) */
  ribbon: "M 70 -20 C 10 60, 40 130, 130 140 C 230 150, 270 200, 230 260 C 200 300, 170 310, 160 330",
  curl: "M 20 260 C 10 180, 80 150, 120 190 C 160 230, 230 200, 200 140 C 170 80, 90 120, 140 60 C 170 25, 230 20, 280 40",
} as const;

export type SquiggleVariant = keyof typeof PATHS;

interface SquiggleProps {
  variant?: SquiggleVariant;
  className?: string;
  /** Couleur du trait principal */
  tone?: "amber" | "yellow" | undefined;
  strokeWidth?: number;
  animated?: boolean;
}

/** Trait manuscrit de la DA : trait jaune avec son ombre orange décalée. */
export function Squiggle({
  variant = "loop",
  className,
  tone,
  strokeWidth = 26,
  animated = false,
}: SquiggleProps) {
  const d = PATHS[variant];
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none overflow-visible", className)}
    >
      <path
        d={d}
        transform="translate(-8 8)"
        className={cn("stroke-brand-orange", animated && "animate-draw")}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        className={cn(
          tone === "yellow" ? "stroke-brand-yellow" : "stroke-brand-amber",
          animated && "animate-draw",
        )}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
