import type { ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Gift, Minus, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BookingSection, IdealCard, OfferCard, RealityCard, ValuesStrip } from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Squiggle, type SquiggleTone } from "@/components/site/Squiggle";
import { Eyebrow, FourRTitle, Hl, HlText, OfferNames, RichText, SectionTitle, Sub } from "@/components/site/Typography";
import {
  BOOKING_URL,
  CONSTAT,
  DIAGNOSTIC,
  IDEAL,
  METHOD_4R,
  OFFERS,
  PAIN_TITLE,
  REALITY,
  STABILITE_OPTIONS,
  TONE,
  type Offer,
} from "@/lib/offers";
import { cn } from "@/lib/utils";

/** Gabarit commun aux 3 pages offres : même structure, même rythme visuel. */
// Toute la page repose sur le fond dominant de l'offre ; seuls les blocs clairs varient d'une section à l'autre.
export function OfferPage({ offer }: { offer: Offer }) {
  const others = OFFERS.filter((o) => o.slug !== offer.slug);
  const tone = TONE[offer.tone];
  // Les rubans alternent droite/gauche d'une partie à l'autre, en finissant à gauche avant le RDV (nœud à gauche)
  const sections: [ComponentType<{ offer: Offer; side: Side }>, string][] = [
    [PainSection, "pain"],
    [Constat, "constat"],
    [Intro, "intro"],
    [Pillars, "pillars"],
    [Steps, "steps"],
    [Results, "results"],
    ...(offer.slug === "stabilite" ? [[OptionsTable, "options"] as [typeof OptionsTable, string]] : []),
    [Bonuses, "bonuses"],
    [BeforeAfter, "before"],
    [Pricing, "pricing"],
    [Scope, "scope"],
    ...(offer.faq.length > 0 ? [[FaqSection, "faq"] as [typeof FaqSection, string]] : []),
  ];
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className={cn(tone.page, tone.surface)}>
        <OfferHero offer={offer} />
        <ValuesStrip className={tone.strip} />
        {sections.map(([Section, key], i) => (
          <div key={key} className={cn(tone.surface, offer.slug === "clarte" && i % 2 === 1 ? "paper-banner" : "paper", i % 2 === 0 && "tint-light")}>
            <Section offer={offer} side={(sections.length - i) % 2 === 1 ? "right" : "left"} />
          </div>
        ))}
        <BookingSection objective={offer.closing} surface={offer.tone} />
        <section className={cn("ribbon-section px-5 py-20 md:px-8", tone.surface, offer.slug === "clarte" ? "paper-banner" : offer.slug === "serenite" ? "paper other-offer-titles" : "paper tint-light")}>
          <SideRibbon side="right" tone={tone.squiggle} />
          <div className="relative mx-auto max-w-5xl">
            <SectionTitle eyebrow="Le parcours" align="center">
              Les <Hl>autres</Hl> étapes
            </SectionTitle>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {others.map((o) => (
                <OfferCard key={o.slug} offer={o} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter light={offer.slug === "clarte"} />
    </div>
  );
}

function OfferHero({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className={cn("relative overflow-hidden", offer.slug === "serenite" && "surface-serenite paper serenite-hero-light")}>
      {/* Nœud aux 2/3 de la hauteur, qui entre et ressort par le bord gauche */}
      <Squiggle
        variant="sideKnot"
        tone={tone.squiggle}
        className="absolute left-0 top-2 w-20 md:top-[40%] md:w-52 xl:w-60"
        strokeWidth={50}
      />
      <Squiggle
        variant="ribbon"
        tone={tone.squiggle}
        className="absolute right-0 top-0 w-28 md:w-56 xl:w-64"
        strokeWidth={50}
      />
      <div className="animate-rise relative mx-auto max-w-5xl px-5 pb-20 pt-44 md:px-8 md:pb-24 md:pt-20 lg:pl-40">
        <div className="flex flex-wrap items-center gap-3">
          <span className={cn("label-caps rounded-full px-3 py-1.5 text-[0.65rem]", tone.badge)}>
            Offre {offer.number} · {offer.stage}
          </span>
          <Link to="/" hash="offres" className="label-caps text-[0.65rem] text-surface-accent hover:underline">
            ← Toutes les offres
          </Link>
        </div>
        <h1 className="mt-8 text-5xl leading-none tracking-tight sm:text-7xl lg:text-8xl">
          <Hl>{offer.name}</Hl>
        </h1>
        <p className="mt-5 text-2xl font-medium md:text-3xl">{offer.tagline}</p>
        <RichText text={offer.heroLead} className="mt-8 max-w-3xl text-lg leading-relaxed text-surface-muted md:text-xl" />
        <ul className="mt-8 grid max-w-3xl gap-3">
          {offer.heroPoints.map((p) => (
            <li key={p} className="flex gap-3">
              <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", tone.badge)}>
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <RichText text={p} />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <span className="animate-alarm inline-block">
            <Button asChild variant={offer.slug === "serenite" ? "ctaLight" : tone.cta} size="xl">
              <a href={BOOKING_URL}>
                RDV découverte 30 min <ArrowRight />
              </a>
            </Button>
          </span>
        </div>
      </div>
    </section>
  );
}

function PainSection({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  const columns = offer.situation ?? DIAGNOSTIC;
  const reality = offer.reality ?? REALITY;
  return (
    <section className="ribbon-section px-5 pb-20 pt-40 md:px-8 md:pt-20">
      {offer.slug !== "clarte" && (
        <Squiggle variant="sideKnot" flip={offer.slug === "serenite" ? "x" : undefined} tone={tone.squiggle} className={cn("pain-knot", offer.slug === "serenite" && "pain-knot-right")} strokeWidth={50} />
      )}
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="Votre situation" className="max-w-4xl">
          <HlText text={offer.painTitle ?? PAIN_TITLE} />
        </SectionTitle>
        <div
          className={cn(
            "mt-10 grid gap-6 text-lg leading-relaxed text-surface-fg/90",
            columns.length === 2 && "md:grid-cols-2",
            columns.length >= 3 && "md:grid-cols-3",
          )}
        >
          {columns.map((p) => (
            <RichText key={p.slice(0, 24)} text={p} />
          ))}
        </div>
        {offer.slug !== "clarte" && (
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <IdealCard text={offer.ideal ?? IDEAL} contrast={false} brown />
            <RealityCard lead={offer.realityLead} items={reality} card={tone.card} brown />
          </div>
        )}
      </div>
    </section>
  );
}

/** Bandeau « Mon constat » : le même message sur les 3 pages, entre « Votre situation » et « La solution » */
function Constat({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <SideRibbon side={side} tone={tone.squiggle} />
      <div className="relative mx-auto max-w-4xl text-center">
        <SectionTitle eyebrow={CONSTAT.eyebrow} align="center" className="max-w-4xl">
          <HlText text={CONSTAT.title} />
        </SectionTitle>
        <RichText
          text={CONSTAT.lead}
          className="mt-8 text-3xl font-semibold leading-[1.15] tracking-tight text-surface-fg md:text-5xl"
        />
        <p className="mt-8">
          <Sub className="text-lg md:text-2xl">{CONSTAT.punch}</Sub>
        </p>
        <RichText text={CONSTAT.body} className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-surface-muted" />
      </div>
    </section>
  );
}

function Intro({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-16 md:px-8">
      <SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" />
      <div
        className={cn(
          "surface-light relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-8 py-14 text-center shadow-soft md:px-16",
          tone.panels[1],
        )}
      >
        <Eyebrow className="relative">La solution</Eyebrow>
        <h2 className="relative mt-4 text-3xl font-semibold md:text-4xl">
          {offer.introTitle.replace(offer.name, "")}
          <Hl>{offer.name}</Hl>
        </h2>
        <p className="mt-2 text-xl font-medium text-muted-foreground">{offer.tagline}</p>
        <RichText text={offer.intro} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed" />
        {offer.extraInfo && (
          <p className="label-caps mt-6 inline-block rounded-full bg-card px-4 py-2 text-[0.65rem] text-brand-red">
            {offer.extraInfo}
          </p>
        )}
      </div>
    </section>
  );
}

function Pillars({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  const cols = offer.pillars.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const isFourR = offer.pillars === METHOD_4R;
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      {offer.slug !== "clarte" && <SideRibbon side={side} tone={tone.squiggle} />}
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={isFourR ? "La méthode" : "Les piliers"} className={isFourR ? "max-w-4xl" : undefined}>
          <HlText text={offer.pillarsTitle} />
        </SectionTitle>
        {offer.pillarsNote && (
          <RichText text={offer.pillarsNote} className="mt-5 max-w-2xl text-lg text-surface-muted" />
        )}
        <ol className={cn("mt-12 grid gap-5 md:grid-cols-2", cols)}>
          {offer.pillars.map((p, i) =>
            isFourR ? (
              // Cartes de la méthode des 4R : trait du résultat aligné sur toutes les cartes
              <li key={p.title} className={cn("surface-light flex flex-col rounded-3xl border border-border p-7", tone.card)}>
                <span className="label-caps text-[0.65rem] text-muted-foreground">Étape {i + 1}</span>
                <h3 className="mt-3 text-2xl">
                  <FourRTitle word={p.title} />
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-foreground/80">{p.text}</p>
                <p className="mt-auto flex min-h-[3.75rem] gap-2 border-t border-border pt-4 text-sm font-semibold text-brand-red">
                  <Check className="size-4 shrink-0" strokeWidth={3} /> {p.result}
                </p>
              </li>
            ) : (
              <li key={p.title} className={cn("flex flex-col rounded-3xl p-7 shadow-soft", offer.slug === "serenite" ? "pillar-brown" : ["surface-light", tone.panels[2]])}>
                <span className={cn("text-5xl font-black", offer.slug === "serenite" ? "text-on-brand" : "text-brand-orange")}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl">
                  <Hl>{p.title}</Hl>
                </h3>
                <RichText text={p.text} className={cn("mt-4 text-sm leading-relaxed", offer.slug === "serenite" ? "text-on-brand" : "text-foreground/80")} />
              </li>
            ),
          )}
        </ol>
      </div>
    </section>
  );
}

function Steps({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <span className={offer.slug === "clarte" ? "max-md:[&_svg]:right-[-2rem] max-md:[&_svg]:left-auto max-md:[&_svg]:top-12" : undefined}><SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" /></span>
      <div className="relative mx-auto max-w-4xl">
        <SectionTitle eyebrow="Le déroulé" className="max-w-4xl">
          Comment se <Hl>déroule</Hl> {offer.stepsNoun.replace(" ", "\u00a0")}
        </SectionTitle>
        <ol className="relative mt-12 space-y-6 border-l-2 border-dashed border-surface-fg/40 pl-8 md:pl-12">
          {offer.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                className={cn(
                  "absolute -left-[3.05rem] top-5 grid size-9 place-items-center rounded-full text-sm font-bold md:-left-[4.05rem]",
                  tone.badge,
                )}
              >
                {i + 1}
              </span>
              <div className={cn("surface-light rounded-3xl p-6 shadow-soft md:p-7", offer.slug === "serenite" ? tone.panels[3] : tone.card)}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    Étape {i + 1} — {s.title}
                  </h3>
                  <span className={cn("label-caps rounded-full px-3 py-1 text-[0.6rem]", offer.slug === "clarte" ? "duration-clarte" : "bg-brand-sand text-brand-red")}>
                    {s.duration}
                  </span>
                </div>
                <RichText text={s.text} className="mt-3 leading-relaxed text-foreground/80" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Results({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      {offer.slug !== "clarte" && <SideRibbon side={side} tone={tone.squiggle} />}
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow={offer.resultsEyebrow}>
          <HlText text={offer.resultsTitle} />
        </SectionTitle>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offer.results.map((r, i) => (
            <div key={r.label} className={cn("surface-light rounded-3xl p-7 shadow-soft", offer.slug === "clarte" ? tone.panels[2] : tone.panels[3])}>
              <p className="label-caps text-[0.6rem] text-brand-orange">Résultat n°{i + 1}</p>
              <h3 className="mt-3">
                <Sub className="text-sm md:text-sm">{r.label}</Sub>
              </h3>
              <RichText text={r.text} className="mt-4 text-[0.95rem] leading-relaxed" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OptionsTable({ offer, side }: { offer: Offer; side: Side }) {
  const { features, essentiel, confort } = STABILITE_OPTIONS;
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" />
      <div className="relative mx-auto max-w-4xl">
        <SectionTitle eyebrow="2 options" align="center">
          <Hl>Essentiel</Hl> et <Hl>Confort</Hl>
        </SectionTitle>
        <div className={cn("surface-light mt-12 overflow-hidden rounded-3xl shadow-soft", tone.card)}>
          <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 bg-brand-red px-6 py-4 text-on-brand md:gap-x-10">
            <span className="label-caps text-[0.6rem] text-brand-yellow">Ce qui est inclus</span>
            <span className="label-caps w-20 text-center text-[0.6rem] md:w-24">Essentiel</span>
            <span className="label-caps w-20 text-center text-[0.6rem] text-brand-yellow md:w-24">Confort</span>
          </div>
          {features.map((f, i) => (
            <div
              key={f}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-x-4 border-t border-border px-6 py-4 md:gap-x-10"
            >
              <span className="text-sm md:text-base">{f}</span>
              <Mark on={Boolean(essentiel[i])} />
              <Mark on={Boolean(confort[i])} />
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-surface-muted">
          <strong>Confort</strong> nécessite d'avoir réalisé l'audit <strong>CLARTÉ</strong> au préalable
        </p>
      </div>
    </section>
  );
}

function Mark({ on }: { on: boolean }) {
  return (
    <span className="flex w-20 justify-center md:w-24">
      {on ? (
        <span className="grid size-7 place-items-center rounded-full bg-brand-orange text-on-brand">
          <Check className="size-4" strokeWidth={3} />
          <span className="sr-only">Inclus</span>
        </span>
      ) : (
        <span className="grid size-7 place-items-center rounded-full bg-muted text-muted-foreground">
          <Minus className="size-4" />
          <span className="sr-only">Non inclus</span>
        </span>
      )}
    </span>
  );
}

function Bonuses({ offer, side }: { offer: Offer; side: Side }) {
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="Bonus inclus">
          {offer.bonuses.length === 1 ? "Le petit" : "Les petits"} <Hl>plus</Hl>
        </SectionTitle>
        <div className={cn("mt-12 grid gap-6", offer.bonuses.length > 1 && "md:grid-cols-2")}>
          {offer.bonuses.map((b) => (
            <div key={b.title} className="surface-light flex gap-5 rounded-3xl border-2 border-brand-amber bg-brand-cream p-7 shadow-soft md:p-8">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-amber text-brand-red">
                <Gift className="size-6" />
              </span>
              <div>
                {b.scope && <p className="label-caps text-[0.6rem] text-brand-orange"><OfferNames text={b.scope} /></p>}
                <h3 className="mt-1 text-lg font-semibold">
                  <RichText text={b.title} />
                </h3>
                <div className="mt-3 text-sm leading-relaxed">
                  <strong>Objectif : </strong>
                  <RichText text={b.goal} className="inline" />
                </div>
                {b.benefit && (
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    <strong>Ce que ça permet : </strong>
                    <OfferNames text={b.benefit} />
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ offer }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <Squiggle variant="sideKnot" tone={tone.squiggle} className={cn("absolute left-0 w-20 md:w-52 xl:w-60", "projection-knot")} strokeWidth={50} />
      <Squiggle variant="ribbon" tone={tone.squiggle} className="absolute right-0 top-0 w-28 md:w-56 xl:w-64" strokeWidth={50} />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="La projection" align="center">
          <Hl>Avant</Hl> / <Hl>Après</Hl>
        </SectionTitle>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className={cn("surface-light rounded-3xl p-8 shadow-soft md:p-10", tone.card)}>
            <p className="label-caps text-xs text-muted-foreground">Avant</p>
            <p className="mt-5 leading-relaxed text-foreground/80"><OfferNames text={offer.before} /></p>
          </div>
          <div className={cn("relative overflow-hidden rounded-3xl p-8 shadow-soft md:p-10", tone.after)}>
            <p className="relative label-caps text-xs text-surface-accent">Après</p>
            <div className="relative mt-5 space-y-5">
              {offer.after.map((a) => (
                <div key={a.text.slice(0, 20)}>
                  {a.label && <p className="mb-2 font-semibold text-surface-accent"><OfferNames text={a.label} /></p>}
                  <RichText text={a.text} className="leading-relaxed" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing({ offer, side }: { offer: Offer; side: Side }) {
  const tone = TONE[offer.tone];
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      <SideRibbon side={side} tone={tone.squiggle} />
      <div className={cn("surface-light relative mx-auto max-w-5xl overflow-hidden rounded-3xl shadow-soft", offer.slug === "serenite" ? tone.panels[3] : tone.card)}>
        {offer.slug !== "serenite" && <div className={cn("h-2.5", tone.surface)} />}
        <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
          <div>
            <Eyebrow>Ce qui est inclus</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold">
              Ce que vous obtenez avec <Hl>{offer.name}</Hl>
            </h2>
            <RichText text={offer.included} className="mt-6 leading-relaxed text-foreground/85" />
          </div>
          <div className="flex flex-col gap-5">
            <div className={cn("rounded-2xl p-6", tone.panels[1])}>
              <p className="label-caps text-[0.6rem] text-brand-red">Tarif</p>
              <p className="mt-2 text-2xl font-bold">{offer.priceLabel}</p>
              <RichText text={offer.priceNote} className="mt-1 text-sm text-muted-foreground" />
            </div>
            <div>
              <p className="label-caps text-[0.6rem] text-muted-foreground">Paiement</p>
              <RichText text={offer.payment} className="mt-1 text-sm" />
            </div>
            <Button asChild variant="cta" size="xl" className="mt-2">
              <a href={BOOKING_URL}>
                Parlons-en en 30 min <ArrowRight />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Scope({ offer, side }: { offer: Offer; side: Side }) {
  const card = TONE[offer.tone].card;
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      {offer.slug !== "clarte" && <SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" />}
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="Pour qui ? Et jusqu'où ?">
          Cette offre est <Hl>pour vous</Hl>{"\u00a0… ou\u00a0pas"}
        </SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ListCard title="Faite pour vous si" items={offer.forYou} card={card} positive />
          <ListCard title="Pas faite pour vous si" items={offer.notForYou} card={card} />
          <ListCard title="Ce que comprend l'offre" items={offer.includes} card={card} positive />
          <ListCard title="Ce qu'elle ne comprend pas" items={offer.excludes} card={card} />
        </div>
      </div>
    </section>
  );
}

function ListCard({
  title,
  items,
  card,
  positive = false,
}: {
  title: string;
  items: string[];
  card: string;
  positive?: boolean;
}) {
  return (
    <div className={cn("surface-light rounded-3xl p-8 shadow-soft", positive ? "bg-brand-cream" : card)}>
      <Eyebrow className={positive ? "text-brand-red" : "text-muted-foreground"}>{title}</Eyebrow>
      <ul className="mt-6 space-y-4">
        {items.map((t) => (
          <li key={t} className="flex gap-3 leading-relaxed">
            {positive ? (
              <Check className="mt-1 size-5 shrink-0 text-brand-orange" strokeWidth={3} />
            ) : (
              <X className="mt-1 size-5 shrink-0 text-brand-rose" strokeWidth={3} />
            )}
            <RichText text={t} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FaqSection({ offer, side }: { offer: Offer; side: Side }) {
  return (
    <section className="ribbon-section px-5 py-20 md:px-8">
      {offer.slug === "serenite" && <SideRibbon side={side} tone={TONE[offer.tone].squiggle} variant="sideRibbon" />}
      <div className="relative mx-auto max-w-3xl">
        <SectionTitle eyebrow="Questions fréquentes">
          Vous vous <Hl>demandez</Hl> peut-être{"\u00a0…"}
        </SectionTitle>
        <Accordion type="single" collapsible defaultValue="q0" className="mt-10">
          {offer.faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className={cn("surface-light mb-4 rounded-2xl border-none px-6 shadow-soft", offer.slug === "serenite" ? "faq-white" : "faq-cream")}>
              <AccordionTrigger className="gap-3 text-base font-semibold hover:no-underline"><span className="min-w-0 text-left"><OfferNames text={f.q} /></span></AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-surface-fg">
                <RichText text={f.a} />
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

type Side = "left" | "right";

/** Ruban de côté : il entre et ressort par le même bord de la page (gauche ou droite, en alternance) */
function SideRibbon({ side, tone, variant = "sideRibbon" }: { side: "left" | "right"; tone: SquiggleTone; variant?: "sideRibbon" | "sideKnot" }) {
  return (
    <Squiggle
      variant={variant}
      flip={(variant === "sideKnot" ? side === "right" : side === "left") ? "x" : undefined}
      tone={tone}
      className={cn("page-ribbon", side === "left" ? "left-0" : "right-0")}
      strokeWidth={50}
    />
  );
}
