import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowRight, Check, Quote, X } from "lucide-react";
import businessCard from "@/assets/vanessa_allain_carte_visite.png.asset.json";
import { Button } from "@/components/ui/button";
import { BOOKING_URL, CLOSING_WORDS, EXPERTISE, TESTIMONIAL, TONE, type Offer, type OfferTone } from "@/lib/offers";
import { cn } from "@/lib/utils";
import { Squiggle } from "./Squiggle";
import { Eyebrow, Hl, OfferNames, RichText, Sub } from "./Typography";

/**
 * Bandeau du bas de la bannière, centré sur la page.
 * `className` fixe le fond et la couleur du texte ; `figures` = false retire « 8 Dirigeants de 6 groupes accompagnés · 23 entreprises accompagnées »
 * (l'accueil les affiche déjà juste en dessous).
 */
export function ValuesStrip({ className, figures = true }: { className?: string | undefined; figures?: boolean }) {
  const items = [
    `Expertise RH depuis ${EXPERTISE.years}`,
    "TPE & PME",
    ...(figures ? [`${EXPERTISE.leaders} de ${EXPERTISE.groups} accompagnés`, `${EXPERTISE.companies} accompagnées`] : []),
  ];
  return (
    <div className={cn("paper", className ?? "bg-brand-sand text-brand-orange [--paper-base:var(--brand-sand)]")}>
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 md:px-8">
        {items.map((t, i) => (
          <span key={t} className="flex items-center gap-6">
            {i > 0 && <span className="hidden h-4 w-0.5 bg-current md:block" aria-hidden="true" />}
            <span className="label-caps text-center text-[0.7rem] font-extrabold! tracking-[0.3em] md:text-xs">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Testimonial({ className }: { className?: string }) {
  return (
    <section className={cn("paper ribbon-section bg-background px-5 py-20 md:px-8", className)}>
      <Squiggle variant="sideRibbon" className="page-ribbon right-0" tone="yellow" strokeWidth={50} />
      <figure className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl surface-orange px-8 py-14 text-on-brand shadow-soft md:px-16">
        <Quote className="relative size-10 text-brand-yellow" aria-hidden="true" />
        <Eyebrow className="relative mt-6 text-brand-yellow">Avis de dirigeant</Eyebrow>
        <blockquote className="relative mt-4 text-xl font-medium leading-relaxed md:text-2xl">
          « {TESTIMONIAL.quote} »
        </blockquote>
        <figcaption className="relative mt-8 flex flex-wrap items-baseline gap-x-3 text-sm">
          <span className="font-semibold">{TESTIMONIAL.author}, {TESTIMONIAL.company}</span>
          <span className="text-on-brand/75">— {TESTIMONIAL.context}</span>
        </figcaption>
      </figure>
    </section>
  );
}

/**
 * Bloc final de réassurance + CTA, identique sur toutes les pages.
 * Sans `surface` : orange texturé de la bannière. Avec `surface` : il reprend le fond de la page de l'offre.
 */
export function BookingSection({ objective, surface }: { objective?: string; surface?: OfferTone }) {
  const tone = surface ? TONE[surface] : undefined;
  return (
    <section id="rdv" className={cn("ribbon-section px-5 py-24 md:px-8", !tone ? "band-brand" : [tone.surface, "paper", (surface === "orange" || surface === "sand") && "tint-light"])}>
      {/* Rubans de côté : ils entrent et ressortent par le même bord, aucun bout visible */}
      <Squiggle variant="ribbon" flip="x" tone={tone?.squiggle} className="banner-ribbon" strokeWidth={50} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <img
          src={businessCard.url}
          alt="Carte de visite de Vanessa ALLAIN, consultante RH : LinkedIn @vanessa-allain-rh, vanessa.allain@laressourcehumaine.fr, laressourcehumaine.fr/vanessa.allain"
          className="mx-auto w-full max-w-md rotate-[-2deg] rounded-3xl shadow-soft ring-4 ring-on-brand/70"
          width={1004}
          height={649}
          loading="lazy"
        />
        <div>
          {objective && <RichText text={objective} className="mb-6 text-lg text-surface-muted" />}
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Réservez votre
            <br />
            <Hl inverse={!tone || tone.cta === "ctaLight"}>RDV découverte</Hl>
            <br />
            de 30 min, <span className="font-normal">pour discuter de votre situation</span>
          </h2>
          <RichText text={CLOSING_WORDS} className="mt-5 max-w-xl text-surface-muted" />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="animate-alarm inline-block">
              <Button asChild variant={tone?.cta ?? "ctaLight"} size="xl">
                <a href={BOOKING_URL}>
                  Réserver mon créneau <ArrowRight />
                </a>
              </Button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Encart offre — même gabarit pour les trois offres, sur le fond dominant de chaque offre */
export function OfferCard({ offer, yellow = false }: { offer: Offer; yellow?: boolean }) {
  const tone = TONE[offer.tone];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 shadow-soft transition-transform duration-300 hover:-translate-y-1.5",
        yellow ? "offer-card-yellow" : tone.surface,
        tone.border,
      )}
    >
      {/* Petit ruban d'angle : toujours le jaune de la marque, y compris sur la carte STABILITÉ */}
      <Squiggle tone="yellow" className="absolute right-0 top-0 w-32" strokeWidth={40} />
      <div className="relative flex flex-1 flex-col p-7 md:p-8">
        <div className="flex items-center justify-between">
          <span className={cn("label-caps rounded-full px-3 py-1.5 text-[0.65rem]", tone.badge)}>
            Étape {offer.number} · {offer.stage}
          </span>
        </div>
        <h3 className="mt-6 text-3xl tracking-tight">
          <Hl>{offer.name}</Hl>
        </h3>
        <p className="mt-2 text-lg font-medium text-surface-muted">{offer.tagline}</p>
        <RichText text={offer.cardSummary} className="mt-5 text-[0.95rem] leading-relaxed" />
        <ul className="mt-6 space-y-3">
          {offer.cardPoints.map((p) => (
            <li key={p} className="flex gap-3 text-sm">
              <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", tone.badge)}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              <OfferNames text={p} />
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <div className="surface-light mb-6 min-h-20 rounded-2xl bg-card px-4 py-3">
            <p className="label-caps text-[0.6rem] text-brand-red">{offer.priceLabel}</p>
            <RichText text={offer.priceNote} className="mt-1 text-xs text-muted-foreground" />
          </div>
          <Button asChild variant={tone.cardCta} size="xl" className="w-full">
            <Link to={`/${offer.slug}`}>
              Découvrir <strong>{offer.name}</strong> <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}

/** « Dans un monde idéal … » sur l'orange de la charte (même encadré sur l'accueil et les offres) */
export function IdealCard({ text, children, contrast = false, brown = false }: { text: string; children?: ReactNode; contrast?: boolean; brown?: boolean }) {
  return (
    <div className={cn(brown ? "surface-brown" : "surface-orange", "rounded-3xl p-8 md:p-10", contrast && "ideal-contrast")}>
      <Sub>Dans un monde idéal{"\u00a0…"}</Sub>
      <RichText text={text} className="mt-6 leading-relaxed" />
      {children}
    </div>
  );
}

/** « Mais la réalité … » avec les croix sur l'orange de la charte */
export function RealityCard({
  lead,
  items,
  card,
  brown = false,
}: {
  lead?: string | undefined;
  items: { title: string; text: string }[];
  card: string;
  brown?: boolean;
}) {
  return (
    <div className={cn("surface-light rounded-3xl border border-border p-8 md:p-10", card)}>
      <Sub>Mais la réalité, c'est plutôt{"\u00a0…"}</Sub>
      {lead && <p className="mt-6 leading-relaxed"><OfferNames text={lead} /></p>}
      <ul className="mt-6 space-y-4">
        {items.map((r) => (
          <li key={r.title} className="flex gap-4">
            <span className={cn("mt-1 grid size-6 shrink-0 place-items-center rounded-full text-on-brand", brown ? "bg-brand-red" : "bg-brand-orange")}>
              <X className="size-3.5" strokeWidth={3} />
            </span>
            <div>
              <p className="font-semibold">{r.title}</p>
              <RichText text={r.text} className="mt-1 text-sm leading-relaxed text-muted-foreground" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

