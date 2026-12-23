import type { Metadata } from "next";
import ContactContent from "@/components/sections/ContactContent";
import { faqs } from "@/data/faq";
import { SITE_URL, COMPANY, OPEN_GRAPH_BASE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt – rzeczoznawca majątkowy Grójec | TOLEMA",
  description: `Zamów wycenę w ${COMPANY.name} Telefon ${COMPANY.phone}, e-mail i formularz. Biuro: ${COMPANY.street}, ${COMPANY.city}. Odpowiadamy w 24 h.`,
  keywords:
    "kontakt rzeczoznawca majątkowy, wycena nieruchomości kontakt, rzeczoznawca Grójec, zamów wycenę, formularz kontaktowy wycena",
  alternates: {
    canonical: `${SITE_URL}/kontakt`,
  },
  // og:title and og:description are filled in by Next from title and description.
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: `${SITE_URL}/kontakt`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <ContactContent />
    </>
  );
}
