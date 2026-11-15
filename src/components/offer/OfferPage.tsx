import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Gift, Minus, X } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { BookingSection, OfferCard, ValuesStrip } from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Squiggle } from "@/components/site/Squiggle";
import { Eyebrow, FourRTitle, Hl, SectionTitle, Sub } from "@/components/site/Typography";
import {
  BOOKING_URL,
  DIAGNOSTIC,
  EXPERTISE,
  IDEAL,
  METHOD_4R,
  OFFERS,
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
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className={cn("texture", tone.surface)}>
        <OfferHero offer={offer} />
        <ValuesStrip className="bg-brand-cream" />
        <PainSection offer={offer} />
        <Intro offer={offer} />
        <Pillars offer={offer} />
        <Steps offer={offer} />
        <Results offer={offer} />
        {offer.slug === "stabilite" && <OptionsTable />}
        <Bonuses offer={offer} />
        <BeforeAfter offer={offer} />
        <Pricing offer={offer} />
        <Scope offer={offer} />
        {offer.faq.length > 0 && <FaqSection offer={offer} />}
        <BookingSection objective={offer.closing} surface={offer.tone} />
        <section className="px-5 py-20 md:px-8">
          <div className="mx-auto max-w-5xl">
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
      <SiteFooter />
    </div>
  );
}

function OfferHero({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className="relative overflow-hidden">
      <Squiggle
        variant="knot"
        tone={tone.squiggle}
        animated
        className="absolute -left-24 top-0 size-56 md:-left-20 md:top-10 md:size-[22rem] xl:size-[26rem]"
        strokeWidth={34}
      />
      <Squiggle
        variant="ribbon"
        tone={tone.squiggle}
        animated
        className="absolute -right-24 -top-16 size-56 md:-right-16 md:size-[26rem] xl:size-[30rem]"
        strokeWidth={34}
      />
      <div className="animate-rise relative mx-auto max-w-5xl px-5 pb-20 pt-36 md:px-8 md:pb-24 md:pt-20 lg:pl-40">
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
        <p className="mt-8 max-w-3xl whitespace-pre-line text-lg leading-relaxed text-surface-muted md:text-xl">
          {offer.heroLead}
        </p>
        <ul className="mt-8 grid max-w-3xl gap-3">
          {offer.heroPoints.map((p) => (
            <li key={p} className="flex gap-3">
              <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", tone.badge)}>
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span className="whitespace-pre-line">{p}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-5">
          <span className="animate-alarm inline-block">
            <Button asChild variant={tone.cta} size="xl">
              <a href={BOOKING_URL}>
                RDV découverte 30 min <ArrowRight />
              </a>
            </Button>
          </span>
          <p className="text-sm text-surface-muted">
            Expertise RH depuis <strong>{EXPERTISE.years}</strong> · {EXPERTISE.groups}, soit{" "}
            <strong>{EXPERTISE.companies}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

function PainSection({ offer }: { offer: Offer }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Votre situation" className="max-w-4xl">
          {offer.slug === "serenite" ? (
            <>
              Vos RH sont <Hl>structurées</Hl>… mais le quotidien vous rattrape
            </>
          ) : (
            <>
              Vous avez <Hl>peur</Hl> de ne pas être en <Hl>conformité</Hl> et d'être rattrapé par un redressement
              ou un prud'homme.
            </>
          )}
        </SectionTitle>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed text-surface-fg/90 md:grid-cols-3">
          {(offer.slug === "serenite" ? offer.situation ?? [] : DIAGNOSTIC).map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        {offer.slug === "stabilite" && offer.situation && (
          <ul className="mt-8 flex flex-wrap gap-3">
            {offer.situation.map((s) => (
              <li key={s} className="rounded-full bg-brand-cream px-4 py-2 text-sm text-brand-red">
                {s}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="surface-light rounded-3xl bg-brand-rose p-8 md:p-10">
            <Sub>Dans un monde idéal…</Sub>
            <p className="mt-6 leading-relaxed">{offer.ideal ?? IDEAL}</p>
          </div>
          <div className="surface-light rounded-3xl border border-border bg-card p-8 md:p-10">
            <Sub>Mais la réalité, c'est plutôt…</Sub>
            <ul className="mt-6 space-y-4">
              {REALITY.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-brand-rose text-brand-red">
                    <X className="size-3.5" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="font-semibold">{r.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Intro({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className="px-5 py-16 md:px-8">
      <div
        className={cn(
          "surface-light relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-8 py-14 text-center shadow-soft md:px-16",
          tone.panels[1],
        )}
      >
        <Squiggle variant="wave" className="absolute -left-16 -top-24 size-56 opacity-80" strokeWidth={20} />
        <Eyebrow>La solution</Eyebrow>
        <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
          {offer.introTitle.replace(offer.name, "")}
          <Hl>{offer.name}</Hl>
        </h2>
        <p className="mt-2 text-xl font-medium text-muted-foreground">{offer.tagline}</p>
        <p className="mx-auto mt-6 max-w-2xl whitespace-pre-line text-lg leading-relaxed">{offer.intro}</p>
        {offer.extraInfo && (
          <p className="label-caps mt-6 inline-block rounded-full bg-card px-4 py-2 text-[0.65rem] text-brand-red">
            {offer.extraInfo}
          </p>
        )}
      </div>
    </section>
  );
}

function Pillars({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  const cols = offer.pillars.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const isFourR = offer.pillars === METHOD_4R;
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Les piliers">{offer.pillarsTitle}</SectionTitle>
        {offer.pillarsNote && <p className="mt-5 max-w-2xl text-lg text-surface-muted">{offer.pillarsNote}</p>}
        <ol className={cn("mt-12 grid gap-5 md:grid-cols-2", cols)}>
          {offer.pillars.map((p, i) => (
            <li key={p.title} className={cn("surface-light flex flex-col rounded-3xl p-7 shadow-soft", tone.panels[2])}>
              {isFourR ? (
                <>
                  <span className="label-caps text-[0.65rem] text-muted-foreground">Étape {i + 1}</span>
                  <h3 className="mt-3 text-2xl">
                    <FourRTitle word={p.title} />
                  </h3>
                </>
              ) : (
                <>
                  <span className="text-5xl font-black text-brand-orange">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl">
                    <Hl>{p.title}</Hl>
                  </h3>
                </>
              )}
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-foreground/80">{p.text}</p>
              {p.result && (
                <p className="mt-auto flex gap-2 border-t border-foreground/15 pt-4 text-sm font-semibold text-brand-red">
                  <Check className="size-4 shrink-0" strokeWidth={3} /> {p.result}
                </p>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Steps({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="Le déroulé">
          Comment se <Hl>déroule</Hl> l'accompagnement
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
              <div className="surface-light rounded-3xl bg-card p-6 shadow-soft md:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">
                    Étape {i + 1} — {s.title}
                  </h3>
                  <span className="label-caps rounded-full bg-brand-sand px-3 py-1 text-[0.6rem] text-brand-red">
                    {s.duration}
                  </span>
                </div>
                <p className="mt-3 whitespace-pre-line leading-relaxed text-foreground/80">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Results({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow={`À la fin du parcours ${offer.name}`}>
          Vous <Hl>repartez</Hl> avec
        </SectionTitle>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {offer.results.map((r, i) => (
            <div key={r.label} className={cn("surface-light rounded-3xl p-7 shadow-soft", tone.panels[3])}>
              <p className="label-caps text-[0.6rem] text-brand-orange">Résultat n°{i + 1}</p>
              <h3 className="mt-3">
                <Sub className="text-sm md:text-sm">{r.label}</Sub>
              </h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OptionsTable() {
  const { features, essentiel, confort } = STABILITE_OPTIONS;
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-4xl">
        <SectionTitle eyebrow="2 options" align="center">
          <Hl>Essentiel</Hl> ou <Hl>Confort</Hl> ?
        </SectionTitle>
        <div className="surface-light mt-12 overflow-hidden rounded-3xl bg-card shadow-soft">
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
          Confort : nécessite d'avoir réalisé l'audit CLARTÉ au préalable.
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

function Bonuses({ offer }: { offer: Offer }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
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
                {b.scope && <p className="label-caps text-[0.6rem] text-brand-orange">{b.scope}</p>}
                <h3 className="mt-1 text-lg font-semibold">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">
                  <strong>Objectif : </strong>
                  {b.goal}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  <strong>Ce que ça permet : </strong>
                  {b.benefit}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter({ offer }: { offer: Offer }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="La projection" align="center">
          <Hl>Avant</Hl> / <Hl>Après</Hl>
        </SectionTitle>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="surface-light rounded-3xl bg-card p-8 shadow-soft md:p-10">
            <p className="label-caps text-xs text-muted-foreground">Avant</p>
            <p className="mt-5 leading-relaxed text-foreground/80">{offer.before}</p>
          </div>
          <div className="grain relative overflow-hidden rounded-3xl bg-brand-red p-8 text-on-brand shadow-soft md:p-10">
            <Squiggle variant="wave" className="absolute -bottom-24 -right-16 size-56 opacity-70" strokeWidth={20} />
            <p className="label-caps text-xs text-brand-yellow">Après</p>
            <div className="relative mt-5 space-y-5">
              {offer.after.map((a) => (
                <div key={a.text.slice(0, 20)}>
                  {a.label && <p className="mb-2 font-semibold text-brand-yellow">{a.label}</p>}
                  <p className="leading-relaxed">{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing({ offer }: { offer: Offer }) {
  const tone = TONE[offer.tone];
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="surface-light mx-auto max-w-5xl overflow-hidden rounded-3xl bg-card shadow-soft">
        <div className={cn("h-2.5", tone.surface)} />
        <div className="grid gap-10 p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
          <div>
            <Eyebrow>Ce qui est inclus</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold">
              Ce que vous obtenez avec <Hl>{offer.name}</Hl>
            </h2>
            <p className="mt-6 leading-relaxed text-foreground/85">{offer.included}</p>
          </div>
          <div className="flex flex-col gap-5">
            <div className={cn("rounded-2xl p-6", tone.panels[1])}>
              <p className="label-caps text-[0.6rem] text-brand-red">Tarif</p>
              <p className="mt-2 text-2xl font-bold">{offer.priceLabel}</p>
              <p className="mt-1 text-sm text-muted-foreground">{offer.priceNote}</p>
            </div>
            <div>
              <p className="label-caps text-[0.6rem] text-muted-foreground">Paiement</p>
              <p className="mt-1 text-sm">{offer.payment}</p>
            </div>
            <div>
              <p className="label-caps text-[0.6rem] text-muted-foreground">Remises parcours</p>
              <ul className="mt-2 space-y-2">
                {offer.discounts.map((d) => (
                  <li key={d} className="flex gap-2 whitespace-pre-line text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-orange" strokeWidth={3} />
                    {d}
                  </li>
                ))}
              </ul>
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

function Scope({ offer }: { offer: Offer }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Pour qui ? Et jusqu'où ?">
          Cette offre est <Hl>pour vous</Hl>… ou pas
        </SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <ListCard title="Faite pour vous si" items={offer.forYou} positive />
          <ListCard title="Pas faite pour vous si" items={offer.notForYou} />
          <ListCard title="Ce que comprend l'offre" items={offer.includes} positive />
          <ListCard title="Ce qu'elle ne comprend pas" items={offer.excludes} />
        </div>
      </div>
    </section>
  );
}

function ListCard({ title, items, positive = false }: { title: string; items: string[]; positive?: boolean }) {
  return (
    <div className={cn("surface-light rounded-3xl p-8 shadow-soft", positive ? "bg-brand-cream" : "bg-card")}>
      <Eyebrow className={positive ? "text-brand-red" : "text-muted-foreground"}>{title}</Eyebrow>
      <ul className="mt-6 space-y-4">
        {items.map((t) => (
          <li key={t} className="flex gap-3 whitespace-pre-line leading-relaxed">
            {positive ? (
              <Check className="mt-1 size-5 shrink-0 text-brand-orange" strokeWidth={3} />
            ) : (
              <X className="mt-1 size-5 shrink-0 text-brand-rose" strokeWidth={3} />
            )}
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FaqSection({ offer }: { offer: Offer }) {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionTitle eyebrow="Questions fréquentes">
          Vous vous <Hl>demandez</Hl> peut-être…
        </SectionTitle>
        <Accordion type="single" collapsible defaultValue="q0" className="mt-10">
          {offer.faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`} className="surface-light mb-4 rounded-2xl border-none bg-card px-6 shadow-soft">
              <AccordionTrigger className="text-base font-semibold hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-foreground/80">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
