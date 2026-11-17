import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ArrowCorner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const ARROW_POS: Record<ArrowCorner, string> = {
  "top-left": "-left-2.5 -top-2.5",
  "top-right": "-right-2.5 -top-2.5 -scale-x-100",
  "bottom-left": "-bottom-2.5 -left-2.5 -scale-y-100",
  "bottom-right": "-bottom-2.5 -right-2.5 -scale-100",
};

/** Étiquette rose avec sa petite flèche, comme sur la bannière */
export function CursorTag({
  children,
  arrow,
  className,
  style,
}: {
  children: ReactNode;
  arrow: ArrowCorner;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span className={cn("animate-float absolute z-20 inline-block", className)} style={style}>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={cn("absolute size-5 drop-shadow-sm", ARROW_POS[arrow])}
      >
        <path
          d="M3 3 L21 10 L10 21 Z"
          className="fill-brand-rose stroke-on-brand/80"
          strokeWidth={2}
          strokeLinejoin="round"
        />
      </svg>
      <span className="pill-tag px-5 py-2 text-xs md:text-sm">{children}</span>
    </span>
  );
}
