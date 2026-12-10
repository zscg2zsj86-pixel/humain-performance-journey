import { render, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteFooter } from "@/components/site/SiteFooter";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Année automatique du pied de page", () => {
  it("utilise l’année actuelle et passe automatiquement à 2027", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T12:00:00Z"));
    const { container, rerender } = render(<SiteFooter />);
    expect(container.textContent).toContain("© 2026 Vanessa ALLAIN");
    vi.setSystemTime(new Date("2027-01-01T12:00:00Z"));
    rerender(<SiteFooter />);
    expect(container.textContent).toContain("© 2027 Vanessa ALLAIN");
  });
});