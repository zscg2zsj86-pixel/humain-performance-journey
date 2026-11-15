import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Libellé de catégorie (Montserrat, capitales espacées) */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("label-caps text-xs text-surface-accent", className)}>{children}</p>;
}

/** Titre de section avec effet surligneur sur un ou plusieurs mots */
export function SectionTitle({
  eyebrow,
  children,
  className,
  align = "left",
}: {
  eyebrow?: ReactNode;
  children: ReactNode;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-surface-fg md:text-[2.75rem]">
        {children}
      </h2>
    </div>
  );
}

export function Hl({
  children,
  inverse = false,
  className,
}: {
  children: ReactNode;
  inverse?: boolean;
  className?: string;
}) {
  return <span className={cn(inverse ? "hl-inverse" : "hl", className)}>{children}</span>;
}

/** Titre des 4R : le R initial en grand R orange, le reste du mot inchangé */
export function FourRTitle({ word }: { word: string }) {
  return (
    <span className="inline-flex items-baseline">
      <span className="mr-0.5 text-6xl font-black leading-none text-brand-orange">{word.charAt(0)}</span>
      <Hl>{word.slice(1)}</Hl>
    </span>
  );
}

export function Sub({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("hl-sub text-base md:text-lg", className)}>{children}</span>;
}
