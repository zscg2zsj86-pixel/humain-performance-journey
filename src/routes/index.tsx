import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import photo from "@/assets/vanessa_allain_photo_cercle.png.asset.json";
import reunion from "@/assets/vanessa_reunion_sans_plafond.png.asset.json";
import photoFrame from "@/assets/cadre_photo_vanessa_v3.png.asset.json";
import presentationVideo from "@/assets/vanessa_allain_presentation.mp4.asset.json";
import presentationPoster from "@/assets/vanessa_allain_presentation_poster.jpg.asset.json";
import sereniteVideo from "@/assets/vanessa_retrouvez_serenite.mp4.asset.json";
import serenitePoster from "@/assets/vanessa_retrouvez_serenite_poster.jpg.asset.json";
import sereniteFrame from "@/assets/cadre_video_4x5_v2.png.asset.json";
import { Button } from "@/components/ui/button";
import { BookingSection, IdealCard, OfferCard, RealityCard, ValuesStrip } from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CursorTag } from "@/components/site/CursorTag";
import { Squiggle } from "@/components/site/Squiggle";
import { Eyebrow, Hl, HlText, RichText, SectionTitle, Sub } from "@/components/site/Typography";
import {
  BOOKING_URL,
  CONSTAT,
  DIAGNOSTIC,
  EXPERTISE,
  EXPERTISE_STATS,
  IDEAL,
  IDEAL_POINTS,
  OFFERS,
  PAIN_TITLE,
  REALITY,
  SOLVING_PROBLEMS,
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
    <div className="paper min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <ValuesStrip figures={false} className="strip-clarte-light" />
        <Problem />
        <Constat />
        <Ideal />
        <Offers />
        <About />
        <Presentation />
        <Fit />
        <BookingSection />
      </main>
      <SiteFooter light />
    </div>
  );
}

function Hero() {
  return (
    <section id="accueil" className="band-brand relative scroll-mt-18 overflow-hidden">
      {/* Nœud aux 2/3 de la hauteur : il entre et ressort par le bord gauche */}
      <Squiggle variant="sideKnot" className="banner-knot" strokeWidth={50} />
      <Squiggle variant="ribbon" className="absolute right-0 top-0 w-28 md:w-56 xl:w-64" strokeWidth={50} />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-60 md:px-8 md:pb-28 md:pt-28 lg:grid-cols-[1.2fr_0.8fr] lg:pl-56 xl:pl-64">
        <div className="animate-rise relative z-10">
          <p className="label-caps text-sm text-brand-yellow md:text-base">Conseil RH – TPE & PME</p>
          <h1 className="mt-6 text-[2.3rem] font-normal leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            L'<Hl inverse>Humain</Hl>
            <br />
            au <strong className="font-extrabold">cœur</strong> de votre <Hl inverse>Performance</Hl>
          </h1>
          <div className="mt-8 max-w-xl space-y-3 text-lg leading-relaxed text-on-brand/90">
            <p>Vous dirigez une ou des TPE & PME jusqu'à 40 salariés ?</p>
            <p>
              Je vous aide en 1 à 3 étapes :
              <br />
              Voir clair, structurer, déléguer vos RH
            </p>
            <p>
              Le but : Être en conformité, gagner du temps <br className="hidden md:inline" />
              et de la sérénité, sans devenir expert RH
            </p>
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
            Agilité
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
            className="bottom-6 right-0 [animation-delay:2.4s]"
            style={{ ["--tilt" as string]: "-3deg" }}
          >
            Bienveillance
          </CursorTag>
        </div>
      </div>
    </section>
  );
}

/** Chiffre qui défile jusqu'à sa valeur quand il arrive à l'écran, puis reste fixe */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(0);
    let frame = 0;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        cancelAnimationFrame(frame);
        if (!visible) {
          setShown(0);
          return;
        }
        const start = performance.now();
        const duration = 2600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: [0, 1], rootMargin: "0px 0px -100px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref} className="inline-block tabular-nums">
      {shown}
    </span>
  );
}

/** Page 2 : les chiffres, puis le problème (le nœud = le problème) */
function Problem() {
  return (
    <section className="paper ribbon-section bg-background px-5 pb-6 pt-16 md:px-8">
      <Squiggle variant="sideRibbon" flip="x" tone="yellow" className="page-ribbon left-0" strokeWidth={50} />
      <dl className="relative mx-auto grid max-w-5xl gap-6 sm:grid-cols-3">
        {EXPERTISE_STATS.map((s) => (
          <div key={s.label} className="rounded-3xl border border-border bg-card p-6 text-center">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="text-5xl font-black text-brand-orange">
                <CountUp value={s.value} />
              </span>{" "}
              <span className="font-semibold text-brand-red">{s.unit}</span>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </dd>
          </div>
        ))}
      </dl>
      <div className="relative mx-auto mt-14 max-w-6xl">
        <SectionTitle eyebrow="Vous vous reconnaissez ?" className="max-w-4xl">
          <HlText text={PAIN_TITLE} />
        </SectionTitle>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/85">
          {DIAGNOSTIC.map((p) => (
            <RichText key={p.slice(0, 20)} text={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Bandeau « Mon constat » : l'angle mort, entre le diagnostic et le monde idéal */
function Constat() {
  return (
    <section className="paper ribbon-section bg-background px-5 py-20 md:px-8">
      <Squiggle variant="sideRibbon" className="page-ribbon right-0 max-md:hidden" strokeWidth={50} />
      <div className="relative mx-auto max-w-4xl px-5 text-center md:px-36 lg:px-8">
        <Eyebrow className="text-sm md:text-base">{CONSTAT.eyebrow}</Eyebrow>
        <h2 className="mt-6 text-balance text-2xl font-semibold leading-[1.15] tracking-tight text-surface-fg md:text-3xl lg:text-[2.5rem]">
          {CONSTAT.title.split("\n").map((line, i) => (
            <span key={i} className="contents">
              {i > 0 && <br />}
              <HlText text={line} />
            </span>
          ))}
        </h2>
        <RichText
          text={CONSTAT.lead}
          className="mt-9 text-2xl font-semibold leading-[1.12] tracking-tight text-surface-fg md:mt-10 md:text-4xl lg:mt-7 lg:text-5xl"
        />
        <p className="mt-10">
          <Sub className="text-xl md:text-3xl">{CONSTAT.punch}</Sub>
        </p>
        <RichText text={CONSTAT.body} className="mx-auto mt-10 max-w-2xl text-balance text-xl leading-relaxed text-muted-foreground" />
      </div>
    </section>
  );
}

/** Page 3 : le monde idéal et la réalité */
function Ideal() {
  return (
    <section className="paper ribbon-section bg-background px-5 pb-8 pt-6 md:px-8">
      <Squiggle
        variant="sideRibbon"
        flip="x"
        className="page-ribbon left-0"
        strokeWidth={50}
      />
      <div className="relative mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
        <IdealCard text={IDEAL}>
          <div className="mt-6 flex flex-wrap gap-2">
            {IDEAL_POINTS.map((p) => (
              <span key={p} className="label-caps rounded-full bg-brand-red px-3 py-1.5 text-[0.6rem] text-on-brand">
                {p}
              </span>
            ))}
          </div>
        </IdealCard>
        <RealityCard items={REALITY} card="bg-card" />
      </div>
    </section>
  );
}

function Offers() {
  return (
    <section id="offres" className="paper ribbon-section scroll-mt-20 bg-brand-sand px-5 pb-24 pt-12 md:px-8">
      <Squiggle variant="sideRibbon" tone="yellow" className="page-ribbon right-0" strokeWidth={50} />
      <div className="relative mx-auto max-w-7xl">
        <SectionTitle eyebrow="Le parcours" align="center">
          De la <Hl>clarté</Hl> à la <Hl>sérénité</Hl>
        </SectionTitle>
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg text-muted-foreground">
          3 offres pensées comme un chemin :
          <br />
          On commence par voir clair, on structure, puis vous déléguez
          <span className="mt-4 block">Chaque étape peut se suivre indépendamment, selon votre situation</span>
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-center whitespace-pre-line text-lg text-brand-red">{SOLVING_PROBLEMS}</p>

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

function About() {
  return (
    <section className="paper ribbon-section bg-brand-sand px-5 py-20 md:px-8">
      <Squiggle variant="sideRibbon" flip="x" className="page-ribbon left-0" tone="yellow" strokeWidth={50} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative mx-auto w-fit">
          <div className="relative aspect-[340/315] w-[300px] max-w-full overflow-hidden rounded-[2rem] shadow-frame md:w-[340px]">
            <div className="absolute inset-x-[4%] inset-y-[4.4%] overflow-hidden rounded-[1.5rem]">
              <img
                src={reunion.url}
                alt="Vanessa Allain, consultante RH, en réunion de travail"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
            <img src={photoFrame.url} alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
          </div>
        </div>
        <div>
          <SectionTitle eyebrow="Qui suis-je ?">
            <Hl>
              <span className="normal-case">Vanessa</span> Allain
            </Hl>
            <br />
            Consultante RH
          </SectionTitle>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-foreground/85">
            <div>
              <p>Une expertise métier exercée :</p>
              <ul className="mt-3 space-y-2">
                {[
                  <>
                    déjà déployée et éprouvée auprès de <strong>{EXPERTISE.leaders} <span className="whitespace-nowrap">de {EXPERTISE.groups}</span></strong>
                    <br />
                    soit <strong>{EXPERTISE.companies}</strong>
                  </>,
                  <>
                    depuis <strong>{EXPERTISE.years}</strong> en RRH et paie
                  </>,
                  <>en lien direct avec les dirigeants</>,
                  <>dans des domaines d'activité variés</>,
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <Check className="mt-1 size-5 shrink-0 text-brand-orange" strokeWidth={3} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p>
              Mon rôle : être votre tiers de confiance.
              <br />
              Un regard expert, extérieur et neutre, qui écoute, comprend votre réalité sans vous juger et vous aide à
              poser un cadre clair
            </p>
            <p className="text-base text-muted-foreground">
              Basée à Jargeau (45) — rendez-vous en visio ou en présentiel selon la distance
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Vidéo de présentation (44 s, format vertical) : entre « Qui suis-je ? » et « Pour qui ? ».
 * L'aperçu s'affiche d'abord ; la vidéo ne se charge qu'au clic, pour ne pas alourdir la page.
 */
type VideoCardProps = {
  src: string;
  poster: string;
  alt: string;
  label: string;
  ratio: "9/16" | "4/5";
  size: string;
  /** Hauteur du bouton lecture, en pourcentage de l'aperçu (50 % par défaut) */
  playTop?: string;
  /** Décor visible sur l'aperçu, pendant la lecture et après la fin */
  frame?: string;
  /** Marge sous la vidéo lue, pour que les contrôles restent au-dessus du décor */
  controlsGap?: string;
};

// Une vidéo qui ne se charge qu'au clic, dans le cadre arrondi à ombre marron
function VideoCard({ src, poster, alt, label, ratio, size, playTop, frame, controlsGap }: VideoCardProps) {
  const [playing, setPlaying] = useState(false);
  const ratioClass = ratio === "9/16" ? "aspect-[9/16]" : "aspect-[4/5]";
  return (
    <div className={`${size} relative overflow-hidden rounded-[2rem] shadow-frame ${ratioClass}`}>
      {playing ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          controls
          playsInline
          className="absolute inset-x-0 top-0 block w-full bg-brand-ink object-cover"
          style={{ height: controlsGap ? `calc(100% - ${controlsGap})` : "100%" }}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={label}
          className="group absolute inset-0 block h-full w-full"
        >
          <img
            src={poster}
            alt={alt}
            className="block h-full w-full object-cover"
            loading="lazy"
          />
          <span className="absolute inset-0 bg-brand-ink/10 transition-colors duration-300 group-hover:bg-brand-ink/20">
            <span
              className="absolute left-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-cream text-brand-red shadow-soft transition-transform duration-300 group-hover:scale-110"
              style={{ top: playTop ?? "50%" }}
            >
              <Play className="size-6 translate-x-0.5 fill-current" aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
      {frame && (
        <img
          src={frame}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-fill"
        />
      )}
    </div>
  );
}

function Presentation() {
  return (
    <section className="paper ribbon-section bg-brand-sand px-5 py-20 md:px-8">
      <Squiggle variant="sideRibbon" className="page-ribbon right-0" tone="yellow" strokeWidth={50} />
      <div className="relative mx-auto max-w-5xl text-center">
        <SectionTitle eyebrow="En vidéo" align="center">
          Comment je peux
          <br />
          <Hl>
            <span className="normal-case">vous aider{"\u00a0"}…</span>
          </Hl>
        </SectionTitle>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 lg:gap-8">
          <VideoCard
            src={sereniteVideo.url}
            poster={serenitePoster.url}
            alt="Aperçu de la vidéo Retrouvez de la sérénité, avec Vanessa Allain"
            label="Lire la vidéo Retrouvez de la sérénité"
            ratio="4/5"
            size="w-full max-w-[19rem] lg:max-w-[27rem]"
            playTop="78%"
            frame={sereniteFrame.url}
            controlsGap="4.6%"
          />
          <VideoCard
            src={presentationVideo.url}
            poster={presentationPoster.url}
            alt="Vanessa Allain, consultante RH, face caméra"
            label="Lire la vidéo de présentation"
            ratio="9/16"
            size="w-full max-w-[19rem]"
            playTop="78%"
          />
        </div>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section className="paper ribbon-section bg-background px-5 py-20 md:px-8">
      <Squiggle
        variant="sideRibbon"
        flip="x"
        className="page-ribbon left-0"
        strokeWidth={50}
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionTitle eyebrow="Pour qui ?" align="center">
          Ces offres sont <Hl>pour vous</Hl>{"\u00a0… ou\u00a0pas"}
        </SectionTitle>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-brand-cream p-8 md:p-10">
            <Eyebrow className="text-brand-red">Faites pour vous si vous êtes</Eyebrow>
            <ul className="mt-6 space-y-4">
              {[
                "Dirigeant d'une TPE/PME jusqu'à 40 salariés\n(ou cumulés sur plusieurs sociétés), en France",
                "Sans responsable RH dédié",
                "Désireux de sécuriser vos RH sans devenir expert,\nen vous appuyant sur une experte",
              ].map((t) => (
                <li key={t} className="flex gap-3 whitespace-pre-line">
                  <Check className="mt-1 size-5 shrink-0 text-brand-orange" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-card p-8 shadow-frame md:p-10">
            <Eyebrow className="text-muted-foreground">Pas faites pour vous si vous êtes</Eyebrow>
            <ul className="mt-6 space-y-4">
              {["Une entreprise de plus de 50 salariés"].map((t) => (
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
