import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/vanessa_allain_logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BOOKING_URL, OFFERS, TONE } from "@/lib/offers";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <Link to="/" hash="accueil" hashScrollIntoView={{ behavior: "instant", block: "start" }} onClick={(event) => {
          if (window.location.pathname === "/" && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "instant" });
          }
        }} className="flex items-center gap-3" aria-label="Vanessa Allain — retour à l’accueil">
          <img src={logo.url} alt="" className="size-11 rounded-full" width={44} height={44} />
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-semibold tracking-wide">Vanessa ALLAIN</span>
            <span className="label-caps block text-[0.6rem] text-brand-orange">Consultante RH</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Offres">
          {OFFERS.map((o) => (
            <Link
              key={o.slug}
              to={`/${o.slug}`}
              className={cn(
                "label-caps rounded-full px-4 py-2 text-[0.7rem] shadow-pill transition-all hover:-translate-y-0.5",
                TONE[o.tone].nav,
              )}
              activeProps={{ className: "ring-2 ring-brand-red ring-offset-2 ring-offset-background" }}
            >
              <strong>{o.name}</strong>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-block">
            <Button asChild variant="cta" size="lg" className="h-11 px-6 text-xs">
              <a href={BOOKING_URL}>RDV découverte</a>
            </Button>
          </span>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Ouvrir le menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetTitle className="label-caps text-xs text-brand-orange">Les offres</SheetTitle>
              <div className="mt-6 flex flex-col gap-3">
                <Link to="/" onClick={() => setOpen(false)} className="text-lg font-semibold">
                  Accueil
                </Link>
                {OFFERS.map((o) => (
                  <Link
                    key={o.slug}
                    to={`/${o.slug}`}
                    onClick={() => setOpen(false)}
                    className={cn("rounded-2xl px-4 py-3 text-lg font-semibold", TONE[o.tone].nav)}
                  >
                    {o.number} · <strong>{o.name}</strong>{" "}
                    <span className="font-normal opacity-80">— {o.tagline}</span>
                  </Link>
                ))}
                <Button asChild variant="cta" size="xl" className="mt-6">
                  <a href={BOOKING_URL} onClick={() => setOpen(false)}>
                    RDV découverte 30 min
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
