import type { ServiceSlug } from "./services";

// Pełne teksty podstron usług (seo.md, punkty 3.2 i 3.3). Używa ich tylko strona
// /oferta/[slug]/, która powstaje przy buildzie, więc teksty nie trafiają do JavaScriptu.
// Zasady pisania (seo.md, „Uwagi”): piszemy jako firma, w liczbie mnogiej, bez imion i zdjęć.
// Nie podajemy szczegółów, których firma nie potwierdziła (terminy, ceny, sposób działania).
// Obszar działania: cała Polska. Szkic można oznaczyć [DO UZUPEŁNIENIA: ...], build go wtedy zatrzyma.

export type ServiceSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  after?: string[];
};

export type ServiceText = {
  title: string;
  description: string;
  keywords: string;
  h1: string;
  h1Strong: string;
  lead: string;
  serviceType: string;
  sections: ServiceSection[];
  faq: { question: string; answer: string }[];
  related: ServiceSlug[];
};

export const serviceTexts: Record<ServiceSlug, ServiceText> = {
  "wycena-dzialki": {
    title: "Wycena działki i gruntu – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty szacunkowe działek budowlanych, rolnych i leśnych: do sprzedaży, kredytu, spadku, podziału majątku i dla urzędu.",
    keywords:
      "wycena działki, wycena gruntu, wycena działki budowlanej, wycena działki rolnej, wycena gruntu rolnego, wycena gruntu leśnego, operat szacunkowy działki, wycena działki Grójec, rzeczoznawca majątkowy Grójec",
    h1: "Wycena działki i gruntu",
    h1Strong: "w Grójcu",
    lead: "Sporządzamy operaty szacunkowe działek budowlanych, rolnych i leśnych oraz gruntów pod inwestycje. Operat szacunkowy określa wartość rynkową gruntu i jest dokumentem, który przyjmują banki, sądy, notariusze i urzędy.",
    serviceType: "Wycena nieruchomości gruntowych",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena działki",
        paragraphs: [
          "Wycenę działki zlecają osoby prywatne, firmy, banki, sądy i urzędy. Cel wyceny ustalamy na samym początku, bo od niego zależy zakres operatu.",
        ],
        list: [
          "Sprzedaż lub zakup działki, gdy chcesz znać jej realną wartość rynkową",
          "Kredyt hipoteczny, np. na budowę domu, gdy działka jest zabezpieczeniem",
          "Spadek, darowizna i zachowek, także na potrzeby urzędu skarbowego",
          "Podział majątku i zniesienie współwłasności",
          "Postępowania sądowe i egzekucyjne",
          "Opłata adiacencka, renta planistyczna i odszkodowanie za grunt przejęty pod drogę",
          "Aktualizacja opłaty rocznej za użytkowanie wieczyste",
        ],
      },
      {
        heading: "Jakie grunty wyceniamy",
        list: [
          "Działki budowlane, także z rozpoczętą budową",
          "Działki rolne i siedliskowe",
          "Grunty leśne",
          "Grunty pod inwestycje: usługowe, przemysłowe i magazynowe",
          "Grunty zajęte pod drogi",
          "Prawo użytkowania wieczystego gruntu",
        ],
      },
      {
        heading: "Od czego zależy wartość działki",
        paragraphs: [
          "Dwie działki o tej samej powierzchni mogą mieć bardzo różną wartość. W operacie uwzględniamy wszystkie cechy, które wpływają na cenę:",
        ],
        list: [
          "Przeznaczenie w miejscowym planie zagospodarowania przestrzennego albo decyzja o warunkach zabudowy",
          "Dostęp do drogi publicznej",
          "Uzbrojenie: prąd, woda, kanalizacja, gaz",
          "Powierzchnia, kształt i ukształtowanie terenu",
          "Położenie, sąsiedztwo i odległość od miasta",
          "Obciążenia, np. służebności, linie energetyczne i hipoteki",
          "Warunki gruntowe, np. tereny podmokłe",
        ],
      },
      {
        heading: "Jak wyceniamy grunt",
        paragraphs: [
          "Działki wyceniamy najczęściej podejściem porównawczym. Analizujemy ceny transakcyjne podobnych gruntów z rejestru cen nieruchomości prowadzonego przez starostwo, a potem korygujemy je o różnice w położeniu, przeznaczeniu, wielkości i uzbrojeniu.",
          "Dla gruntów, które przynoszą dochód, np. dzierżawionych, stosujemy także podejście dochodowe. Przed sporządzeniem operatu oglądamy działkę na miejscu.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny działki zwykle wystarczą:"],
        list: [
          "Numer księgi wieczystej",
          "Wypis i wyrys z ewidencji gruntów",
          "Wypis i wyrys z miejscowego planu albo decyzja o warunkach zabudowy, jeśli jest",
          "Umowy dotyczące działki, np. dzierżawy lub służebności, jeśli są",
          "Informacje o przyłączach i mediach",
        ],
      },
      {
        heading: "Ile kosztuje wycena działki",
        paragraphs: [
          "Cena zależy od celu wyceny, rodzaju i wielkości gruntu oraz liczby działek. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Jak długo ważny jest operat szacunkowy działki?",
        answer:
          "Operat może być wykorzystywany przez 12 miesięcy od daty sporządzenia, chyba że w tym czasie zmieniły się przepisy albo istotne cechy działki. Po tym terminie operat można wykorzystać ponownie, jeśli rzeczoznawca majątkowy potwierdzi jego aktualność.",
      },
      {
        question: "Czy bank przyjmie operat od TOLEMA?",
        answer:
          "Sporządzamy operaty do zabezpieczenia kredytów i posiadamy uprawnienia do wycen dla potrzeb zabezpieczenia wierzytelności bankowych (nr 418 i 10/2018). Jesteśmy też na liście rzeczoznawców rekomendowanych przez Związek Banków Polskich. Przed zleceniem warto zapytać w banku, czy nie wymaga wyceny od rzeczoznawcy z własnej listy.",
      },
      {
        question: "Czym operat różni się od wyceny z kalkulatora online?",
        answer:
          "Kalkulator online podaje tylko orientacyjną kwotę. Operat szacunkowy sporządza rzeczoznawca majątkowy z państwowymi uprawnieniami, na podstawie oględzin i analizy cen transakcyjnych. To dokument, który przyjmują banki, sądy, notariusze i urzędy.",
      },
    ],
    related: ["wycena-gospodarstwa-rolnego-i-sadu"],
  },
  "wycena-gospodarstwa-rolnego-i-sadu": {
    title: "Wycena gospodarstwa rolnego i sadu – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia gospodarstwa rolne i sady: grunty, nasadzenia, budynki, chłodnie i maszyny. Do zachowku, spadku, podziału majątku i kredytu.",
    keywords:
      "wycena gospodarstwa rolnego, wycena gospodarstwa rolnego do zachowku, wycena sadu, wycena sadu owocowego, wycena nasadzeń, wycena gruntów rolnych, rzeczoznawca wycena gospodarstwa rolnego, wycena gospodarstwa Grójec",
    h1: "Wycena gospodarstwa rolnego i sadu",
    h1Strong: "w Grójcu",
    lead: "Wyceniamy całe gospodarstwa rolne i sadownicze: grunty, sady i nasadzenia, budynki mieszkalne i gospodarcze, chłodnie oraz maszyny. Siedzibę mamy w Grójcu, w sercu największego zagłębia sadowniczego w Polsce.",
    serviceType: "Wycena gospodarstw rolnych",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena gospodarstwa",
        paragraphs: [
          "Gospodarstwo rolne to zwykle kilka działek, budynki, nasadzenia i sprzęt. Wycena pokazuje wartość całości albo poszczególnych składników, zależnie od celu.",
        ],
        list: [
          "Zachowek i dział spadku, gdy gospodarstwo przejął jeden ze spadkobierców",
          "Darowizna i przekazanie gospodarstwa następcy",
          "Podział majątku i zniesienie współwłasności",
          "Sprzedaż lub zakup gospodarstwa albo jego części",
          "Kredyt, gdy grunty lub budynki są zabezpieczeniem",
          "Odszkodowanie, np. za grunt przejęty pod drogę",
          "Postępowania sądowe i egzekucyjne",
        ],
      },
      {
        heading: "Co wyceniamy w gospodarstwie",
        list: [
          "Grunty orne, łąki i pastwiska",
          "Sady i inne nasadzenia wieloletnie",
          "Siedlisko z domem mieszkalnym",
          "Budynki gospodarcze: stodoły, obory, garaże i magazyny",
          "Chłodnie i przechowalnie owoców",
          "Maszyny i urządzenia rolnicze i sadownicze, np. ciągniki, opryskiwacze, platformy i linie do sortowania",
        ],
        after: [
          "Posiadamy też uprawnienia do szacowania ruchomości, maszyn i urządzeń, więc całe gospodarstwo, razem ze sprzętem, można wycenić w jednej firmie.",
        ],
      },
      {
        heading: "Od czego zależy wartość gospodarstwa",
        list: [
          "Klasa bonitacyjna gleby i powierzchnia użytków rolnych",
          "Liczba, kształt i układ działek oraz dojazd do nich",
          "Przeznaczenie w miejscowym planie, np. możliwość zabudowy części gruntów",
          "Gatunki, odmiany, wiek i stan sadu",
          "Wyposażenie sadu, np. nawadnianie, siatki przeciwgradowe i ogrodzenie",
          "Stan techniczny i przydatność budynków",
          "Położenie i sytuacja na lokalnym rynku gruntów rolnych",
        ],
      },
      {
        heading: "Jak wyceniamy gospodarstwo",
        paragraphs: [
          "Każdy składnik gospodarstwa wyceniamy odpowiednią metodą. Grunty najczęściej porównujemy z cenami transakcyjnymi podobnych gruntów rolnych z rejestru cen nieruchomości. Budynki wyceniamy razem z gruntem albo osobno, gdy wymaga tego cel wyceny.",
          "Sad wyceniamy z uwzględnieniem wieku drzew, ich stanu i okresu, przez który będą jeszcze owocować. Maszyny i urządzenia wyceniamy osobno, na podstawie ich stanu i cen na rynku wtórnym.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny gospodarstwa przydadzą się:"],
        list: [
          "Numery ksiąg wieczystych wszystkich działek",
          "Wypis z rejestru gruntów z klasami gleby",
          "Wypis i wyrys z miejscowego planu albo decyzja o warunkach zabudowy, jeśli jest",
          "Informacje o sadach: gatunki, odmiany i rok posadzenia",
          "Dokumentacja budynków, jeśli jest",
          "Wykaz maszyn z marką, modelem i rokiem produkcji",
        ],
      },
      {
        heading: "Ile kosztuje wycena gospodarstwa",
        paragraphs: [
          "Cena zależy od celu wyceny, liczby działek i budynków, wielkości sadów oraz liczby maszyn. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Na jaki dzień wycenia się gospodarstwo do zachowku?",
        answer:
          "Przy zachowku wartość gospodarstwa ustala się według jego stanu z dnia otwarcia spadku, czyli śmierci spadkodawcy, ale według cen z dnia, w którym ustala się zachowek. Tak przyjmuje orzecznictwo Sądu Najwyższego. Dlatego w operacie opisujemy stan gospodarstwa z dnia otwarcia spadku, nawet jeśli od tego czasu się zmienił.",
      },
      {
        question: "Czy sad wycenia się razem z gruntem?",
        answer:
          "Drzewa są częścią gruntu, na którym rosną, więc sad zwykle wyceniamy razem z działką. W operacie można też pokazać osobno wartość samych nasadzeń, np. na potrzeby odszkodowania albo podziału majątku.",
      },
      {
        question: "Czy wyceniacie też maszyny rolnicze?",
        answer:
          "Tak. Posiadamy uprawnienia do szacowania ruchomości, maszyn i urządzeń, więc ciągniki, opryskiwacze i inny sprzęt możemy wycenić razem z resztą gospodarstwa.",
      },
    ],
    related: ["wycena-dzialki"],
  },
};
