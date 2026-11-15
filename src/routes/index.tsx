import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import photo from "@/assets/vanessa_allain_photo_cercle.png.asset.json";
import { Button } from "@/components/ui/button";
import { BookingSection, OfferCard, Testimonial, ValuesStrip } from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CursorTag } from "@/components/site/CursorTag";
import { Squiggle } from "@/components/site/Squiggle";
import { Eyebrow, FourRTitle, Hl, SectionTitle, Sub } from "@/components/site/Typography";
import {
  BOOKING_URL,
  DIAGNOSTIC,
  DISCOUNTS,
  EXPERTISE,
  IDEAL,
  IDEAL_POINTS,
  METHOD_4R,
  OFFERS,
  REALITY,
} from "@/lib/offers";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vanessa Allain — Consultante RH pour TPE & PME" },
      {
        name: "description",
        content:
          "Audit, structuration et RH externalisée pour les dirigeants de TPE/PME sans responsable RH. 25 ans d'expérience RH, 23 entreprises accompagnées.",
      },
      { property: "og:title", content: "Vanessa Allain — L'humain au cœur de votre performance" },
      {
        property: "og:description",
        content: "CLARTÉ, STABILITÉ, SÉRÉNITÉ : trois offres RH pour sécuriser votre entreprise, à votre rythme.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <ValuesStrip />
        <Stats />
        <Pains />
        <Offers />
        <Method />
        <Testimonial />
        <About />
        <Fit />
        <Discounts />
        <BookingSection />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="texture band-brand relative overflow-hidden">
      <Squiggle
        variant="knot"
        animated
        className="absolute -left-24 top-0 size-64 opacity-90 md:-left-20 md:top-10 md:size-[22rem] md:opacity-100 xl:size-[26rem]"
        strokeWidth={34}
      />
      <Squiggle
        variant="ribbon"
        animated
        className="absolute -right-24 -top-16 size-64 md:-right-16 md:size-[26rem] xl:size-[30rem]"
        strokeWidth={34}
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-40 md:px-8 md:pb-28 md:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:pl-56 xl:pl-64">
        <div className="animate-rise relative z-10">
          <p className="label-caps text-sm text-brand-yellow md:text-base">Conseil RH – TPE & PME</p>
          <h1 className="mt-6 text-[2.6rem] font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            L'<Hl inverse>Humain</Hl>
            <br />
            au <strong className="font-extrabold">cœur</strong> de votre <Hl inverse>Performance</Hl>
          </h1>
          <div className="mt-8 max-w-xl space-y-3 text-lg leading-relaxed text-on-brand/90">
            <p>Vous dirigez une ou des TPE & PME jusqu'à 40 salariés ?</p>
            <p>Je vous aide en 1 à 3 étapes : à voir clair, à structurer, à déléguer vos RH.</p>
            <p>Le but : être en conformité, sans devenir expert RH.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <span className="animate-alarm inline-block">
              <Button asChild variant="ctaLight" size="xl">
                <a href={BOOKING_URL}>
                  RDV découverte 30 min <ArrowRight />
                </a>
              </Button>
            </span>
            <Button asChild variant="ctaGhost" size="xl">
              <a href="#offres">Voir les 3 offres</a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <img
            src={photo.url}
            alt="Vanessa Allain, consultante RH"
            className="relative z-10 mx-auto aspect-square w-80 md:w-96"
            width={384}
            height={384}
          />
          <CursorTag arrow="top-left" className="left-[58%] top-[60%]" style={{ ["--tilt" as string]: "-6deg" }}>
            Bienveillance
          </CursorTag>
          <CursorTag
            arrow="top-right"
            className="-left-6 bottom-6 [animation-delay:1.2s]"
            style={{ ["--tilt" as string]: "4deg" }}
          >
            Efficacité
          </CursorTag>
          <CursorTag
            arrow="top-left"
            className="-bottom-6 right-0 [animation-delay:2.4s]"
            style={{ ["--tilt" as string]: "-3deg" }}
          >
            Agilité
          </CursorTag>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "25", unit: "ans", label: "d'expertise RH et paie" },
    { value: "6", unit: "groupes", label: "accompagnés" },
    { value: "23", unit: "entreprises", label: "au total" },
  ];
  return (
    <section className="px-5 py-16 md:px-8">
      <dl className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-3xl border border-border bg-card p-6 text-center">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="text-5xl font-black text-brand-orange">{s.value}</span>{" "}
              <span className="font-semibold text-brand-red">{s.unit}</span>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Pains() {
  return (
    <section className="relative overflow-hidden px-5 py-20 md:px-8">
      <Squiggle variant="ribbon" className="absolute -right-28 top-0 hidden size-80 md:block" strokeWidth={30} />
      <Squiggle variant="knot" className="absolute -bottom-24 -left-32 hidden size-80 lg:block" strokeWidth={30} />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="Vous vous reconnaissez ?" className="max-w-4xl">
          Vous avez <Hl>peur</Hl> de ne pas être en <Hl>conformité</Hl> et d'être rattrapé par un redressement ou
          un prud'homme.
        </SectionTitle>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed text-foreground/85 md:grid-cols-3">
          {DIAGNOSTIC.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-brand-rose p-8 md:p-10">
            <Sub>Dans un monde idéal…</Sub>
            <p className="mt-6 leading-relaxed">{IDEAL}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {IDEAL_POINTS.map((p) => (
                <span key={p} className="label-caps rounded-full bg-card px-3 py-1.5 text-[0.6rem] text-brand-red">
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
            <Sub>Mais la réalité, c'est plutôt…</Sub>
            <ul className="mt-6 space-y-5">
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

function Offers() {
  return (
    <section id="offres" className="relative scroll-mt-20 overflow-hidden bg-brand-sand px-5 py-24 md:px-8">
      <Squiggle variant="wave" className="absolute -right-20 top-10 size-64 opacity-80" strokeWidth={20} />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle eyebrow="Le parcours" align="center">
          De la <Hl>clarté</Hl> à la <Hl>sérénité</Hl>
        </SectionTitle>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground">
          3 offres pensées comme un chemin :
          <br />
          On commence par voir clair, on structure, puis vous déléguez.
          <br />
          Chaque étape peut se suivre indépendamment, selon votre situation.
        </p>

        <ol className="mx-auto mt-12 hidden max-w-4xl items-center justify-between lg:flex" aria-hidden="true">
          {OFFERS.map((o, i) => (
            <li key={o.slug} className="flex flex-1 items-center last:flex-none">
              <span className="label-caps whitespace-nowrap text-[0.7rem] text-brand-red">
                {o.number} · {o.stage}
              </span>
              {i < OFFERS.length - 1 && <span className="mx-4 h-0.5 flex-1 rounded bg-brand-orange/40" />}
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((o) => (
            <OfferCard key={o.slug} offer={o} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="La méthode" className="max-w-4xl">
          Les <Hl>4R</Hl>, pour déterminer les priorités de mise en conformité
        </SectionTitle>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {METHOD_4R.map((r, i) => (
            <li key={r.title} className="flex flex-col rounded-3xl border border-border bg-card p-7">
              <span className="label-caps text-[0.65rem] text-muted-foreground">Étape {i + 1}</span>
              <h3 className="mt-3 text-2xl">
                <FourRTitle word={r.title} />
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{r.text}</p>
              <p className="mt-auto flex gap-2 border-t border-border pt-4 text-sm font-semibold text-brand-red">
                <Check className="size-4 shrink-0" strokeWidth={3} /> {r.result}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto">
          <Squiggle variant="curl" className="absolute -left-16 -top-12 size-56" strokeWidth={22} />
          <img
            src={photo.url}
            alt="Portrait de Vanessa Allain, consultante RH"
            className="relative aspect-square w-72 md:w-80"
            loading="lazy"
          />
        </div>
        <div>
          <SectionTitle eyebrow="Qui suis-je ?">
            <Hl className="normal-case">Vanessa</Hl> <Hl>Allain</Hl>, consultante RH
          </SectionTitle>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
            <p>
              Une expertise métier exercée depuis <strong>{EXPERTISE.years}</strong> en RRH et paie, en lien direct
              avec les dirigeants, dans des domaines d'activité variés, déjà déployée et éprouvée auprès de <strong>{EXPERTISE.groups}</strong>, soit{" "}
              <strong>{EXPERTISE.companies}</strong> au total.
            </p>
            <p>
              Mon rôle : être votre tiers de confiance. Un regard expert, extérieur et neutre, qui écoute, comprend votre
              réalité sans vous juger et vous aide à poser un cadre clair.
            </p>
            <p className="text-base text-muted-foreground">
              Basée à Jargeau (45) — rendez-vous en visio ou en présentiel selon la distance.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Pour qui ?" align="center">
          Ces offres sont <Hl>pour vous</Hl>… ou pas
        </SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-cream p-8 md:p-10">
            <Eyebrow className="text-brand-red">Faites pour vous si vous êtes</Eyebrow>
            <ul className="mt-6 space-y-4">
              {[
                "Dirigeant d'une TPE/PME jusqu'à 40 salariés\n(ou cumulés sur plusieurs sociétés), en France",
                "Sans responsable RH dédié",
                "Désireux de sécuriser vos RH sans devenir expert, en vous appuyant sur une experte",
              ].map((t) => (
                <li key={t} className="flex gap-3 whitespace-pre-line">
                  <Check className="mt-1 size-5 shrink-0 text-brand-orange" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
            <Eyebrow className="text-muted-foreground">Pas faites pour vous si vous êtes</Eyebrow>
            <ul className="mt-6 space-y-4">
              {["Une entreprise de plus de 50 salariés", "Dans les secteurs de l'industrie ou de la GMS"].map((t) => (
                <li key={t} className="flex gap-3">
                  <X className="mt-1 size-5 shrink-0 text-brand-rose" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Discounts() {
  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border-2 border-dashed border-brand-orange/50 p-8 md:p-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow="Avantage parcours">
            Combinez les offres, et <Hl>gagnez</Hl>
          </SectionTitle>
          <Link to="/clarte" className="label-caps text-xs text-brand-orange hover:text-brand-red">
            Commencer par CLARTÉ →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DISCOUNTS.map((d) => (
            <div key={d.text} className="rounded-2xl bg-card p-6">
              <p className="text-4xl font-black text-brand-orange">{d.value}</p>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/80">{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
