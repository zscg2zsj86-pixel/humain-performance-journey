import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Libellé de catégorie (Montserrat, capitales espacées) */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("label-caps text-xs text-brand-orange", className)}>{children}</p>;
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
      <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-foreground md:text-[2.75rem]">
        {children}
      </h2>
    </div>
  );
}

export function Hl({ children, inverse = false }: { children: ReactNode; inverse?: boolean }) {
  return <span className={inverse ? "hl-inverse" : "hl"}>{children}</span>;
}

export function Sub({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("hl-sub text-base md:text-lg", className)}>{children}</span>;
}
