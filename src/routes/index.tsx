import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, X } from "lucide-react";
import portrait from "@/assets/vanessa_allain_portrait.png.asset.json";
import { Button } from "@/components/ui/button";
import { BookingSection, OfferCard, Testimonial, ValuesStrip } from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Squiggle } from "@/components/site/Squiggle";
import { Eyebrow, Hl, SectionTitle, Sub } from "@/components/site/Typography";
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
      { title: "Vanessa Allain — Spécialiste RH pour TPE & PME" },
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
    <section className="grain band-brand relative overflow-hidden">
      <Squiggle variant="loop" animated className="absolute -bottom-24 -left-32 hidden size-80 md:block lg:size-[24rem]" />
      <Squiggle variant="hook" animated className="absolute -right-24 -bottom-10 hidden size-96 lg:block" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="animate-rise relative z-10 lg:pl-16">
          <p className="label-caps text-xs text-brand-yellow">Conseil RH · TPE & PME</p>
          <h1 className="mt-6 text-[2.6rem] font-normal leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            L'<Hl inverse>Humain</Hl>
            <br />
            au <strong className="font-extrabold">cœur</strong> de votre <Hl inverse>Performance</Hl>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-on-brand/90">
            Vous dirigez une TPE ou une PME sans responsable RH ? Je vous aide à voir clair, à structurer, puis à
            déléguer vos RH — pour être en conformité, sans devenir expert.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild variant="ctaLight" size="xl">
              <a href={BOOKING_URL}>
                RDV découverte 30 min <ArrowRight />
              </a>
            </Button>
            <Button asChild variant="ctaGhost" size="xl">
              <a href="#offres">Voir les 3 offres</a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <img
            src={portrait.url}
            alt="Vanessa Allain, spécialiste RH"
            className="relative z-10 mx-auto aspect-square w-72 rounded-full ring-[10px] ring-brand-amber md:w-80"
            width={320}
            height={320}
          />
          <span
            className="pill-tag animate-float absolute -top-2 right-0 z-20 px-5 py-2 text-xs md:text-sm"
            style={{ ["--tilt" as string]: "-8deg" }}
          >
            Bienveillance
          </span>
          <span
            className="pill-tag animate-float absolute bottom-16 -left-4 z-20 px-5 py-2 text-xs [animation-delay:1.2s] md:text-sm"
            style={{ ["--tilt" as string]: "4deg" }}
          >
            Efficacité
          </span>
          <span
            className="pill-tag animate-float absolute -bottom-4 right-4 z-20 px-6 py-2 text-xs [animation-delay:2.4s] md:text-sm"
            style={{ ["--tilt" as string]: "-3deg" }}
          >
            Agilité
          </span>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { value: "25", unit: "ans", label: "d'expertise RRH et paies" },
    { value: "6", unit: "groupes", label: "accompagnés" },
    { value: "23", unit: "entreprises", label: "au total" },
    { value: "40", unit: "salariés", label: "jusqu'à, sans RH dédié" },
  ];
  return (
    <section className="px-5 py-16 md:px-8">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 md:grid-cols-4">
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
    <section className="px-5 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="Vous vous reconnaissez ?">
          Les RH, <Hl>ce n'est pas</Hl> votre métier.
          <br />
          Et c'est normal.
        </SectionTitle>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed text-foreground/85 md:grid-cols-3">
          {DIAGNOSTIC.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-brand-cream p-8 md:p-10">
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
          Trois offres pensées comme un chemin : on commence par voir clair, on structure, puis vous déléguez. Chaque
          étape peut se suivre indépendamment, selon votre situation.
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
        <SectionTitle eyebrow="La méthode">
          Les <Hl>4R</Hl>, pour traiter vos RH dans le bon ordre
        </SectionTitle>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Restitution de l'audit, structuration : chaque action est classée par priorité, pour écarter d'abord ce qui
          compte le plus.
        </p>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {METHOD_4R.map((r, i) => (
            <li key={r.title} className="relative rounded-3xl border border-border bg-card p-7">
              <span className="text-6xl font-black text-brand-orange">R</span>
              <span className="label-caps ml-1 text-[0.65rem] text-muted-foreground">Étape {i + 1}</span>
              <h3 className="mt-3 text-2xl">
                <Hl>{r.title}</Hl>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{r.text}</p>
              <p className="mt-5 flex gap-2 border-t border-border pt-4 text-sm font-semibold text-brand-red">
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
            src={portrait.url}
            alt="Portrait de Vanessa Allain"
            className="relative aspect-square w-72 rounded-full ring-[10px] ring-brand-amber md:w-80"
            loading="lazy"
          />
        </div>
        <div>
          <SectionTitle eyebrow="Qui suis-je ?">
            <Hl>Vanessa</Hl> Allain, spécialiste RH
          </SectionTitle>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
            <p>
              Une expertise métier exercée depuis <strong>{EXPERTISE.years}</strong> en RRH et en paie, dans des
              domaines d'activité variés, déjà déployée et éprouvée auprès de <strong>{EXPERTISE.groups}</strong>, soit{" "}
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
                "Dirigeant d'une TPE/PME jusqu'à 40 salariés (ou cumulés sur plusieurs sociétés), en France",
                "Sans responsable RH dédié",
                "Désireux de sécuriser vos RH sans devenir expert, en vous appuyant sur une experte",
              ].map((t) => (
                <li key={t} className="flex gap-3">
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
            Combinez les offres, <Hl>gagnez</Hl>
          </SectionTitle>
          <Link to="/clarte" className="label-caps text-xs text-brand-orange hover:text-brand-red">
            Commencer par CLARTÉ →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {DISCOUNTS.map((d) => (
            <div key={d.text} className="rounded-2xl bg-card p-6">
              <p className="text-4xl font-black text-brand-orange">{d.value}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{d.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
