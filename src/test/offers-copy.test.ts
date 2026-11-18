import { describe, expect, it } from "vitest";
import { DIAGNOSTIC, DISCOUNTS, METHOD_4R, OFFERS, REALITY, getOffer } from "@/lib/offers";

// Tous les textes affichés d'une offre (hors balises SEO)
function visibleTexts(): string[] {
  const out: string[] = [...DIAGNOSTIC, ...REALITY.map((r) => r.text), ...DISCOUNTS.map((d) => d.text)];
  for (const o of OFFERS) {
    out.push(o.heroLead, ...o.heroPoints, o.cardSummary, ...o.cardPoints, o.intro, o.closing, o.included, o.payment);
    out.push(...o.pillars.map((p) => p.text), ...o.steps.map((s) => s.text), ...o.results.map((r) => r.text));
    out.push(...o.forYou, ...o.notForYou, ...o.includes, ...o.excludes, o.before, ...o.after.map((a) => a.text));
    out.push(...o.faq.map((f) => f.a), ...o.faq.map((f) => f.q));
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

  it("SÉRÉNITÉ : Gain de temps, Sérénité, Conformité RH", () => {
    const labels = getOffer("serenite").results.map((r) => r.label);
    expect(labels).toEqual(expect.arrayContaining(["Gain de temps", "Sérénité", "Conformité RH"]));
    expect(labels).not.toContain("Vision & clarté");
  });

  it("CLARTÉ : le RDV de restitution est le premier point inclus, sans RDV de clarification", () => {
    const includes = getOffer("clarte").includes;
    expect(includes[0]).toBe("RDV de restitution de 1 h");
    expect(includes.some((i) => i.includes("clarification"))).toBe(false);
  });

  it("chaque offre a des questions-réponses", () => {
    for (const o of OFFERS) expect(o.faq.length).toBeGreaterThan(1);
  });
});
