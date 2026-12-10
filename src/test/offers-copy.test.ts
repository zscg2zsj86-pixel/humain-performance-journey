import { describe, expect, it } from "vitest";
import { CONSTAT, DIAGNOSTIC, EXPERTISE, EXPERTISE_STATS, IDEAL, METHOD_4R, OFFERS, PAIN_TITLE, REALITY, SOLVING_PROBLEMS, getOffer } from "@/lib/offers";

describe("Chiffres de l'accueil", () => {
  it("compte 8 dirigeants de 6 groupes et conserve 25 ans et 23 entreprises", () => {
    expect(EXPERTISE_STATS.map((stat) => stat.value)).toEqual([25, 8, 23]);
    expect(Number.parseInt(EXPERTISE.groups, 10)).toBe(6);
    expect(EXPERTISE_STATS[1]?.label).toBe(`de ${EXPERTISE.groups} conseillés`);
  });
});

// Tous les textes affichés d'une offre (hors balises SEO)
function visibleTexts(): string[] {
  const out: string[] = [...DIAGNOSTIC, ...REALITY.map((r) => r.text), IDEAL, SOLVING_PROBLEMS];
  for (const o of OFFERS) {
    out.push(o.heroLead, ...o.heroPoints, o.cardSummary, ...o.cardPoints, o.intro, o.closing, o.included, o.payment);
    out.push(...o.pillars.map((p) => p.text), ...o.steps.map((s) => s.text), ...o.results.map((r) => r.text));
    out.push(...o.forYou, ...o.notForYou, ...o.includes, ...o.excludes, o.before, ...o.after.map((a) => a.text));
    out.push(...o.faq.map((f) => f.a), ...o.faq.map((f) => f.q), o.priceNote, ...(o.situation ?? []));
    out.push(o.ideal ?? "", o.realityLead ?? "", ...o.bonuses.map((b) => b.goal));
    out.push(CONSTAT.eyebrow, CONSTAT.title, CONSTAT.lead, CONSTAT.punch, CONSTAT.body);
  }
  return out;
}

describe("Typographie des textes de Vanessa", () => {
  it("aucun texte ne se termine par un point", () => {
    const withDot = visibleTexts().filter((t) => /[^.]\.$/.test(t.trim()));
    expect(withDot).toEqual([]);
  });

  it("une espace précède toujours « … »", () => {
    const glued = visibleTexts().filter((t) => /\S…/.test(t));
    expect(glued).toEqual([]);
  });
});

describe("Règles des offres", () => {
  it("CLARTÉ et STABILITÉ : Solde avec une majuscule", () => {
    expect(getOffer("clarte").payment).toContain("Solde à la fin de la mission");
    expect(getOffer("stabilite").payment).toContain("Solde à la fin de la mission");
  });

  it("la méthode des 4R n'apparaît que dans STABILITÉ", () => {
    expect(OFFERS.filter((o) => o.pillars === METHOD_4R).map((o) => o.slug)).toEqual(["stabilite"]);
  });

  it("STABILITÉ a 3 cartes « Vous repartez avec »", () => {
    expect(getOffer("stabilite").results).toHaveLength(3);
  });

  it("SÉRÉNITÉ : Conformité, Efficacité, Sérénité", () => {
    expect(getOffer("serenite").results.map((r) => r.label)).toEqual(["Conformité", "Efficacité", "Sérénité"]);
  });

  it("CLARTÉ : Vision & clarté, puis Décisions financières, puis Posture & sécurité", () => {
    expect(getOffer("clarte").results.map((r) => r.label)).toEqual([
      "Vision & clarté",
      "Décisions financières",
      "Posture & sécurité",
    ]);
  });

  it("aucune remise n'est affichée", () => {
    const all = JSON.stringify(OFFERS);
    expect(all).not.toMatch(/-\s?\d+\s?%/);
    expect(all).not.toMatch(/remises? parcours|souscrites? simultanément/i);
  });

  it("aucune offre n'exclut les secteurs Industrie et GMS", () => {
    expect(visibleTexts().filter((t) => /industrie|gms/i.test(t))).toEqual([]);
  });

  it("« Vous passez votre temps à résoudre des problèmes » est repris tel quel", () => {
    expect(SOLVING_PROBLEMS.startsWith("Vous passez votre temps à résoudre des problèmes")).toBe(true);
  });

  it("le titre du problème finit par « prud'homme ? »", () => {
    expect(PAIN_TITLE.endsWith("prud'homme ?")).toBe(true);
  });

  it("STABILITÉ : 5 étapes, la 5e pour répondre aux questions", () => {
    const steps = getOffer("stabilite").steps;
    expect(steps).toHaveLength(5);
    expect(steps[4]?.title).toBe("Répondre aux questions");
  });

  it("SÉRÉNITÉ : « Je n'ai que quelques salariés » en 1re question, sans budget ni « pourquoi vous »", () => {
    const qs = getOffer("serenite").faq.map((f) => f.q);
    expect(qs[0]).toMatch(/^Je n'ai que quelques salariés/);
    expect(qs.some((q) => /budget|Pourquoi vous/.test(q))).toBe(false);
  });

  it("CLARTÉ : rendez-vous en présentiel possible à moins de 30 km de Jargeau", () => {
    const last = getOffer("clarte").faq.at(-1)?.a ?? "";
    expect(last).toContain("moins de 30 km de Jargeau (45)");
  });

  it("STABILITÉ et SÉRÉNITÉ reprennent la question de la distance", () => {
    const st = getOffer("stabilite").faq;
    const se = getOffer("serenite").faq;
    expect(st[0]?.q).toBe("La structuration se fait-elle à distance ou sur place ?");
    expect(st[0]?.a).toContain("moins de 30 km de Jargeau (45)");
    expect(se.at(-1)?.q).toBe("L'accompagnement se fait-il à distance ou sur place ?");
    expect(se.at(-1)?.a).toContain("moins de 30 km de Jargeau (45)");
  });

  it("CLARTÉ : le périmètre inclus ne liste plus les rendez-vous", () => {
    const includes = getOffer("clarte").includes;
    expect(includes[0]).toBe("Compte-rendu chiffré de ce qui est en conformité ou non");
    expect(includes.some((i) => i.includes("clarification"))).toBe(false);
  });

  it("chaque offre a des questions-réponses", () => {
    for (const o of OFFERS) expect(o.faq.length).toBeGreaterThan(1);
  });

  it("le constat « angle mort » est écrit tel que Vanessa l'a dicté", () => {
    expect(CONSTAT.eyebrow).toBe("Mon constat après 25 ans de recul");
    expect(CONSTAT.title).toBe("Concernant les **dirigeants**\net les **RH**");
    expect(CONSTAT.lead.replace(/\n/g, " ")).toBe("On ne sait pas qu'on ne sait pas ce qu'on ne sait pas");
    expect(CONSTAT.punch).toBe("C'est l'angle mort");
    expect(CONSTAT.body).toContain("J'aurai à cœur de vous le démontrer");
    expect(CONSTAT.body).not.toContain("mon rôle");
    expect(CONSTAT.body.replace(/\u00a0/g, " ")).toContain("« Ça a très bien fonctionné jusqu'à présent »");
    expect(CONSTAT.body).toContain("démontrer,\npour que vous ne vous preniez pas");
  });
});

 describe("Règles V5", () => {
  it("CLARTÉ : Document Unique actualisé chaque année", () => {
    expect(getOffer("clarte").bonuses[0]?.goal).toContain("Document Unique mis à jour annuellement");
  });
  it("STABILITÉ : les questions sont calées dans la semaine suivant la vidéo", () => {
    expect(getOffer("stabilite").steps[4]?.text.replace(/\*\*/g, "")).toContain("sous 1 semaine, à réception de la vidéo du fonctionnement des tableaux de suivi (Étape 4)");
  });
  it("STABILITÉ : « mettre aux normes », jamais « être aux normes »", () => {
    const o = getOffer("stabilite");
    expect(o.results[0]?.text).toContain("les conseils pour vous mettre aux normes");
    expect(o.after[0]?.text).toContain("les conseils pour vous mettre aux normes");
    expect(JSON.stringify(o)).not.toContain("être aux normes");
  });
 });
