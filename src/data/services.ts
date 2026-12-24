// Lista podstron usług (seo.md, punkt 3.2). Z niej powstają adresy /oferta/<slug>/,
// menu „Oferta” w nawigacji (w tej kolejności), linki w etykietach na /oferta/ i wpisy w mapie strony.
// Plik jest lekki celowo: nawigacja i strona oferty działają w przeglądarce, więc wszystko,
// co tu jest, trafia do JavaScriptu każdej strony. Pełne teksty są w serviceTexts.ts.
//
// Zasada: usługa trafia tutaj dopiero z pełną treścią w serviceTexts.ts. Żadnych pustych stron.
// Szkic oznaczaj w tekście jako [DO UZUPEŁNIENIA: ...] - build zgłosi błąd, dopóki taki znacznik
// jest na stronie (scripts/check-drafts.mjs), więc szkic nie trafi przypadkiem na serwer.

export type ServiceGroup = "Co wyceniamy" | "W jakim celu";

export const services = [
  {
    slug: "wycena-mieszkania",
    label: "Wycena mieszkania",
    group: "Co wyceniamy",
    // Etykiety z sekcji „Zakres usług” na /oferta/, które mają prowadzić do tej podstrony.
    offerTags: ["Wycena mieszkania", "Lokal mieszkalny", "Lokal spółdzielczy"],
  },
  {
    slug: "wycena-domu",
    label: "Wycena domu",
    group: "Co wyceniamy",
    offerTags: ["Wycena domu", "Wycena budynku", "Budynki mieszkalne", "Dwory i wille"],
  },
  {
    slug: "wycena-dzialki",
    label: "Wycena działki i gruntu",
    group: "Co wyceniamy",
    offerTags: ["Wycena gruntu", "Wycena działki"],
  },
  {
    slug: "wycena-gospodarstwa-rolnego-i-sadu",
    label: "Wycena gospodarstwa rolnego i sadu",
    group: "Co wyceniamy",
    offerTags: ["Nieruchomości rolne", "Sady i uprawy"],
  },
  {
    slug: "wycena-nieruchomosci-komercyjnych",
    label: "Wycena nieruchomości komercyjnych",
    group: "Co wyceniamy",
    offerTags: [
      "Lokal użytkowy",
      "Nieruchomości komercyjne",
      "Nieruchomości przemysłowe",
      "Nieruchomości magazynowe",
      "Nieruchomości biurowe",
      "Wycena czynszu",
      "Wycena dzierżawy",
    ],
  },
  {
    slug: "wycena-przedsiebiorstwa",
    label: "Wycena przedsiębiorstwa",
    group: "Co wyceniamy",
    offerTags: [
      "Wycena przedsiębiorstwa",
      "Zorganizowana część przedsiębiorstwa",
      "Wycena spółki",
      "Wycena udziałów",
      "Wycena akcji",
      "Działalność gospodarcza",
      "Aktywa niematerialne",
      "Rozliczenie ze wspólnikiem",
    ],
  },
  {
    slug: "wycena-maszyn-i-urzadzen",
    label: "Wycena maszyn i urządzeń",
    group: "Co wyceniamy",
    offerTags: [
      "Maszyny budowlane",
      "Maszyny rolnicze",
      "Maszyny przemysłowe",
      "Linie technologiczne",
      "Środki trwałe",
    ],
  },
  {
    slug: "kosztorysy-i-szkody",
    label: "Kosztorysy i szacowanie szkód",
    group: "Co wyceniamy",
    offerTags: [
      "Kosztorys po zalaniu",
      "Kosztorys ubezpieczeniowy",
      "Szkody powykonawcze",
      "Nienależyte wykonanie prac",
      "Kosztorys powykonawczy",
      "Szacowanie strat",
    ],
  },
  {
    slug: "sluzebnosc-przesylu",
    label: "Wycena służebności przesyłu",
    group: "Co wyceniamy",
    offerTags: [
      "Wycena służebności",
      "Bezumowne korzystanie z nieruchomości",
      "Droga konieczna",
      "Przejazd i przechód",
    ],
  },
  {
    slug: "operat-szacunkowy-do-kredytu",
    label: "Operat szacunkowy do kredytu",
    group: "W jakim celu",
    offerTags: [],
  },
  {
    slug: "wycena-do-spadku-i-darowizny",
    label: "Wycena do spadku i darowizny",
    group: "W jakim celu",
    offerTags: [],
  },
  {
    slug: "wycena-do-podzialu-majatku",
    label: "Wycena do podziału majątku",
    group: "W jakim celu",
    offerTags: [],
  },
  {
    slug: "wycena-dla-urzedu",
    label: "Wycena dla urzędu",
    group: "W jakim celu",
    offerTags: ["Aktualizacja opłaty rocznej", "Prawo użytkowania wieczystego"],
  },
] as const satisfies readonly {
  slug: string;
  label: string;
  group: ServiceGroup;
  offerTags: readonly string[];
}[];

export type ServiceSlug = (typeof services)[number]["slug"];

export const serviceHref = (slug: ServiceSlug) => `/oferta/${slug}`;
