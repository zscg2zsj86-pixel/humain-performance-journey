import { Link } from "@tanstack/react-router";
import logo from "@/assets/vanessa_allain_logo.png.asset.json";
import { OFFERS } from "@/lib/offers";

export function SiteFooter({ light = false }: { light?: boolean }) {
  return (
    <footer className={light ? "surface-clarte paper tint-light" : "band-brand"}>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr] md:px-8">
        <div className="flex items-start gap-4">
          <img src={logo.url} alt="Logo Vanessa ALLAIN, consultante RH" className="size-20 rounded-full ring-2 ring-on-brand/60" />
          <div>
            <p className="text-lg font-semibold">Vanessa ALLAIN</p>
            <p className="label-caps mt-1 text-[0.65rem] text-brand-yellow">Consultante RH · TPE & PME</p>
            <p className="mt-4 max-w-xs text-sm text-on-brand/85">L'humain au cœur de votre performance</p>
            <p className="mt-2 max-w-xs text-sm text-on-brand/85">Basée à Jargeau (45), en visio ou en présentiel</p>
          </div>
        </div>
        <div>
          <p className="label-caps text-[0.65rem] text-brand-yellow">Les offres</p>
          <ul className="mt-4 space-y-2 text-sm">
            {OFFERS.map((o) => (
              <li key={o.slug}>
                <Link to={`/${o.slug}`} className="hover:text-brand-yellow">
                  {o.number} · <strong>{o.name}</strong> — {o.tagline}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label-caps text-[0.65rem] text-brand-yellow">Valeurs</p>
          <p className="mt-4 text-sm text-on-brand/85">Bienveillance · Efficacité · Agilité</p>
          <p className="mt-6 text-xs text-on-brand/70">© {new Date().getFullYear()} Vanessa ALLAIN</p>
        </div>
      </div>
    </footer>
  );
}
