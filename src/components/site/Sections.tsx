import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Quote } from "lucide-react";
import portrait from "@/assets/vanessa_allain_portrait.png.asset.json";
import { Button } from "@/components/ui/button";
import { BOOKING_URL, CLOSING_WORDS, EXPERTISE, TESTIMONIAL, TONE, type Offer } from "@/lib/offers";
import { cn } from "@/lib/utils";
import { Squiggle } from "./Squiggle";
import { Eyebrow, Hl } from "./Typography";

/** Bandeau crème du bas de la bannière */
export function ValuesStrip() {
  const items = [`+${EXPERTISE.years} d'expérience RH`, "Conseil RH", "TPE & PME", `${EXPERTISE.groups} · ${EXPERTISE.companies}`];
  return (
    <div className="bg-brand-sand">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 py-4 md:justify-end md:px-8">
        {items.map((t, i) => (
          <span key={t} className="flex items-center gap-6">
            {i > 0 && <span className="hidden h-4 w-0.5 bg-brand-orange md:block" aria-hidden="true" />}
            <span className="label-caps text-[0.7rem] tracking-[0.3em] text-brand-orange md:text-xs">{t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Testimonial({ className }: { className?: string }) {
  return (
    <section className={cn("px-5 py-20 md:px-8", className)}>
      <figure className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-brand-red px-8 py-14 text-on-brand shadow-soft md:px-16">
        <Squiggle variant="wave" tone="yellow" className="absolute -right-16 -top-20 size-56 opacity-90" strokeWidth={22} />
        <Quote className="size-10 text-brand-yellow" aria-hidden="true" />
        <Eyebrow className="mt-6 text-brand-yellow">Avis de dirigeant</Eyebrow>
        <blockquote className="mt-4 text-xl font-medium leading-relaxed md:text-2xl">
          « {TESTIMONIAL.quote} »
        </blockquote>
        <figcaption className="mt-8 flex flex-wrap items-baseline gap-x-3 text-sm">
          <span className="font-semibold">{TESTIMONIAL.author}, {TESTIMONIAL.company}</span>
          <span className="text-on-brand/75">— {TESTIMONIAL.context}</span>
        </figcaption>
      </figure>
    </section>
  );
}

/** Bloc final de réassurance + CTA, identique sur toutes les pages */
export function BookingSection({ objective }: { objective?: string }) {
  return (
    <section id="rdv" className="grain band-brand relative overflow-hidden px-5 py-24 md:px-8">
      <Squiggle variant="curl" className="absolute -left-24 bottom-0 hidden size-80 md:block" />
      <Squiggle variant="hook" className="absolute -right-10 -top-10 size-64 md:size-80" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[auto_1fr]">
        <img
          src={portrait.url}
          alt="Vanessa Allain, spécialiste RH"
          className="mx-auto size-44 rounded-full ring-8 ring-brand-amber md:size-56"
          loading="lazy"
        />
        <div>
          {objective && <p className="mb-6 text-lg text-on-brand/90">{objective}</p>}
          <h2 className="text-3xl font-semibold leading-tight md:text-5xl">
            Prenez un <Hl inverse>RDV découverte</Hl> de 30 min
          </h2>
          <p className="mt-5 max-w-xl text-on-brand/90">
            Pour discuter de votre situation. {CLOSING_WORDS}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild variant="ctaLight" size="xl">
              <a href={BOOKING_URL}>
                Réserver mon créneau <ArrowRight />
              </a>
            </Button>
            <span className="label-caps text-[0.65rem] text-brand-yellow">— Vanessa</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Carte offre — même gabarit pour les trois offres */
export function OfferCard({ offer, featured = false }: { offer: Offer; featured?: boolean }) {
  const tone = TONE[offer.tone];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-transform duration-300 hover:-translate-y-1.5",
        featured && "ring-2 ring-offset-4 ring-offset-background",
        featured && tone.ring,
      )}
    >
      <div className={cn("h-2.5", tone.bar)} />
      <div className="flex flex-1 flex-col p-7 md:p-8">
        <div className="flex items-center justify-between">
          <span className={cn("label-caps rounded-full px-3 py-1.5 text-[0.65rem]", tone.badge)}>
            Étape {offer.number} · {offer.stage}
          </span>
          <span className="text-5xl font-black text-brand-sand" aria-hidden="true">
            {offer.number}
          </span>
        </div>
        <h3 className="mt-6 text-3xl tracking-tight">
          <Hl>{offer.name}</Hl>
        </h3>
        <p className="mt-2 text-lg font-medium text-muted-foreground">{offer.tagline}</p>
        <p className="mt-5 text-[0.95rem] leading-relaxed">{offer.cardSummary}</p>
        <ul className="mt-6 space-y-3">
          {offer.cardPoints.map((p) => (
            <li key={p} className="flex gap-3 text-sm">
              <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", tone.badge)}>
                <Check className="size-3" strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          <div className={cn("mb-6 min-h-20 rounded-2xl px-4 py-3", tone.soft)}>
            <p className="label-caps text-[0.6rem] text-brand-red">{offer.priceLabel}</p>
            <p className="mt-1 text-xs text-muted-foreground">{offer.priceNote}</p>
          </div>
          <Button asChild variant="cta" size="xl" className="w-full">
            <Link to={`/${offer.slug}`}>
              Découvrir {offer.name} <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
