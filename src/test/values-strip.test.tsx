import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ValuesStrip } from "@/components/site/Sections";

describe("Bandeau du haut", () => {
  it("pas de « Conseil RH », les dirigeants et les entreprises sont cités", () => {
    const { container } = render(<ValuesStrip />);
    const text = container.textContent ?? "";

    expect(text).not.toContain("Conseil RH");
    expect(text).toContain("Expertise RH depuis 25 ans");
    expect(text).toContain("TPE & PME");
    expect(text).toContain("8 Dirigeants de 6 groupes accompagnés");
    expect(text).toContain("23 entreprises accompagnées");
  });

  it("l'accueil garde les deux premiers libellés, sans les chiffres", () => {
    const { container } = render(<ValuesStrip figures={false} />);
    const text = container.textContent ?? "";

    expect(text).toContain("Expertise RH depuis 25 ans");
    expect(text).toContain("TPE & PME");
    expect(text).not.toContain("Dirigeants");
    expect(text).not.toContain("entreprises");
  });
});
