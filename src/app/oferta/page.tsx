import type { Metadata } from "next";
import OfferContent from "@/components/sections/OfferContent";
import { SITE_URL, OPEN_GRAPH_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wycena nieruchomości, maszyn i firm – Grójec | TOLEMA",
  description:
    "TOLEMA z Grójca: operaty szacunkowe mieszkań, domów, działek i gospodarstw, wyceny maszyn i firm, służebności, kosztorysy szkód.",
  keywords:
    "wycena nieruchomości, wycena mieszkania, wycena domu, wycena działki, wycena gruntu, wycena budynku, wycena maszyn, wycena środków technicznych, rzeczoznawca majątkowy, wycena przedsiębiorstwa, wycena biznesu, kosztorys budowlany, wycena szkód, wycena służebności, wycena użytkowania wieczystego",
  alternates: {
    canonical: `${SITE_URL}/oferta`,
  },
  // og:title and og:description are filled in by Next from title and description.
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: `${SITE_URL}/oferta`,
  },
};

export default function OfferPage() {
  return <OfferContent />;
}
