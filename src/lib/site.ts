import type { Metadata } from "next";

export const SITE_URL = "https://tolema.pl";
export const SITE_NAME = "TOLEMA nieruchomości";

// Wspólna baza `openGraph` (podgląd linku na Facebooku, WhatsAppie, Messengerze).
// Next łączy metadane płytko: własne `openGraph` strony zastępuje całe `openGraph` z layoutu,
// razem z obrazkiem. Dlatego każde `openGraph` zaczyna się od `...OPEN_GRAPH_BASE`.
// Obrazek: public/opengraph-image.png (1200×630). Przy zmianie obrazka zmień też nazwę pliku,
// bo .htaccess każe przeglądarkom trzymać pliki PNG przez rok.
export const OPEN_GRAPH_BASE = {
  siteName: SITE_NAME,
  locale: "pl_PL",
  type: "website",
  images: [
    {
      url: "/opengraph-image.png",
      width: 1200,
      height: 630,
      alt: "TOLEMA nieruchomości - rzeczoznawca majątkowy w Grójcu. Wyceny nieruchomości, maszyn i przedsiębiorstw",
    },
  ],
} satisfies NonNullable<Metadata["openGraph"]>;

// Dane spółki - wymagane na stronie (art. 206 KSH, art. 5 UŚUDE) i w polityce prywatności.
export const COMPANY = {
  name: "TOLEMA NIERUCHOMOŚCI sp. z o.o.",
  street: "ul. Zdrojowa 13",
  postalCode: "05-600",
  city: "Grójec",
  court: "Sąd Rejonowy dla m.st. Warszawy w Warszawie, XIV Wydział Gospodarczy Krajowego Rejestru Sądowego",
  krs: "0001129629",
  nip: "7972088888",
  regon: "529755370",
  shareCapital: "5 000,00 zł",
  email: "info@tolema.pl",
  phone: "+48 737 535 554",
  phoneHref: "tel:+48737535554",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zdrojowa+13%2C+05-600+Gr%C3%B3jec",
};

// Obszar działania w danych schema.org: cała Polska (decyzja z 24.12.2026, seo.md, „Uwagi”).
export const AREA_SERVED = { "@type": "Country", name: "Polska" } as const;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
