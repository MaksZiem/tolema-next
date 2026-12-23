import type { Metadata } from "next";
import ProcessContent from "@/components/sections/ProcessContent";
import { processSteps } from "@/data/processSteps";
import { SITE_URL, OPEN_GRAPH_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jak przebiega wycena nieruchomości krok po kroku | TOLEMA",
  description:
    "Od zlecenia, przez oględziny i analizę rynku, po operat szacunkowy. Zobacz, jak krok po kroku przebiega wycena nieruchomości w TOLEMA.",
  keywords:
    "jak przebiega wycena nieruchomości, proces wyceny nieruchomości, etapy wyceny nieruchomości, operat szacunkowy, rzeczoznawca majątkowy, wycena krok po kroku, metody wyceny nieruchomości",
  alternates: {
    canonical: `${SITE_URL}/jak-przebiega-wycena`,
  },
  // og:title and og:description are filled in by Next from title and description.
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: `${SITE_URL}/jak-przebiega-wycena`,
  },
};

const processJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "Jak przebiega wycena nieruchomości",
  description:
    "Proces wyceny nieruchomości przez rzeczoznawcę majątkowego, od zlecenia i ustalenia jego celu, przez oględziny i analizę rynku, aż po sporządzenie i przekazanie operatu szacunkowego.",
  step: processSteps.map((step, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: step.name,
    text: step.text,
  })),
};

export default function ProcessPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(processJsonLd) }}
      />
      <ProcessContent />
    </>
  );
}
