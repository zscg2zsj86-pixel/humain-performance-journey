import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/vanessa_allain_logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BOOKING_URL, OFFERS } from "@/lib/offers";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 py-3 md:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo.url} alt="" className="size-11 rounded-full" width={44} height={44} />
          <span className="leading-tight">
            <span className="block text-[0.95rem] font-semibold tracking-wide">Vanessa Allain</span>
            <span className="label-caps block text-[0.6rem] text-brand-orange">Spécialiste RH</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Offres">
          {OFFERS.map((o) => (
            <Link
              key={o.slug}
              to={`/${o.slug}`}
              className="label-caps rounded-full px-4 py-2 text-[0.7rem] text-foreground/80 transition-colors hover:bg-brand-sand hover:text-brand-red"
              activeProps={{ className: "bg-brand-sand text-brand-red" }}
            >
              {o.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="cta" size="lg" className="hidden h-11 px-6 text-xs sm:inline-flex">
            <a href={BOOKING_URL}>RDV découverte</a>
          </Button>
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
                    className="text-lg font-semibold"
                  >
                    {o.number} · {o.name}{" "}
                    <span className="font-normal text-muted-foreground">— {o.tagline}</span>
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
