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
  className?: string | undefined;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="whitespace-pre-line text-3xl font-semibold leading-[1.15] tracking-tight text-surface-fg md:text-[2.75rem]">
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

/** Met en gras les passages entre **…** */
function withBold(line: string): ReactNode[] {
  // Espace insécable devant « … » pour qu'il ne parte jamais seul à la ligne
  return line.replace(/ …/g, "\u00a0…").split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

/**
 * Texte des offres : chaque \n est un retour à la ligne, **mot** passe en gras,
 * une ligne qui commence par « – » ou « • » devient une puce (« • » = sous-puce).
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={cn("block", className)}>
      {text.split("\n").map((line, i) => {
        const bullet = /^([–•]) (.*)$/.exec(line);
        if (bullet) {
          const sub = bullet[1] === "•";
          return (
            <span key={i} className={cn("relative block", sub ? "pl-9" : "pl-4")}>
              <span className={cn("absolute", sub ? "left-4" : "left-0")} aria-hidden="true">
                {bullet[1]}
              </span>
              {withBold(bullet[2] ?? "")}
            </span>
          );
        }
        return (
          <span key={i} className="block">
            {withBold(line)}
          </span>
        );
      })}
    </span>
  );
}
