import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/components/offer/OfferPage";
import { getOffer } from "@/lib/offers";

const offer = getOffer("clarte");

export const Route = createFileRoute("/clarte")({
  head: () => ({
    meta: [
      { title: offer.seo.title },
      { name: "description", content: offer.seo.description },
      { property: "og:title", content: offer.seo.title },
      { property: "og:description", content: offer.seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <OfferPage offer={offer} />,
});
