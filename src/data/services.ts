// Lista podstron usług (seo.md, punkt 3.2). Z niej powstają adresy /oferta/<slug>/,
// linki w stopce, linki w etykietach na /oferta/ i wpisy w mapie strony.
// Plik jest lekki celowo: stopka i strona oferty działają w przeglądarce, więc wszystko,
// co tu jest, trafia do JavaScriptu każdej strony. Pełne teksty są w serviceTexts.ts.
//
// Zasada: usługa trafia tutaj dopiero z pełną treścią w serviceTexts.ts. Żadnych pustych stron.
// Szkic oznaczaj w tekście jako [DO UZUPEŁNIENIA: ...] - build zgłosi błąd, dopóki taki znacznik
// jest na stronie (scripts/check-drafts.mjs), więc szkic nie trafi przypadkiem na serwer.

export type ServiceGroup = "Co wyceniamy" | "W jakim celu";

export const services = [
  {
    slug: "wycena-dzialki",
    label: "Wycena działki i gruntu",
    group: "Co wyceniamy",
    // Etykiety z sekcji „Zakres usług” na /oferta/, które mają prowadzić do tej podstrony.
    offerTags: ["Wycena gruntu", "Wycena działki"],
  },
  {
    slug: "wycena-gospodarstwa-rolnego-i-sadu",
    label: "Wycena gospodarstwa rolnego i sadu",
    group: "Co wyceniamy",
    offerTags: ["Nieruchomości rolne", "Sady i uprawy"],
  },
] as const satisfies readonly {
  slug: string;
  label: string;
  group: ServiceGroup;
  offerTags: readonly string[];
}[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceHref = (slug: ServiceSlug) => `/oferta/${slug}`;
