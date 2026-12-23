import type { Metadata } from "next";
import HomeContent from "@/components/sections/HomeContent";
import { SITE_URL, SITE_NAME, COMPANY, OPEN_GRAPH_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} – rzeczoznawca majątkowy Grójec`,
  description: `${COMPANY.name} z Grójca: operaty szacunkowe nieruchomości, wyceny maszyn i firm, kosztorysy szkód. Powiat grójecki i całe Mazowsze.`,
  keywords:
    "rzeczoznawca majątkowy Grójec, wycena nieruchomości, operat szacunkowy, wycena maszyn, wycena przedsiębiorstwa, rzeczoznawca majątkowy mazowieckie",
  alternates: {
    canonical: SITE_URL,
  },
  // og:title and og:description are filled in by Next from title and description.
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: SITE_URL,
  },
};

export default function Home() {
  return <HomeContent />;
}
