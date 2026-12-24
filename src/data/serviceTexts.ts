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
    related: [
      "wycena-gospodarstwa-rolnego-i-sadu",
      "operat-szacunkowy-do-kredytu",
      "wycena-do-spadku-i-darowizny",
    ],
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
    related: ["wycena-dzialki", "wycena-do-spadku-i-darowizny"],
  },
  "wycena-domu": {
    title: "Wycena domu i budynku mieszkalnego – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty szacunkowe domów jednorodzinnych, bliźniaków i budynków mieszkalnych: do sprzedaży, kredytu, spadku i podziału majątku.",
    keywords:
      "wycena domu, wycena domu jednorodzinnego, wycena domu przez rzeczoznawcę, operat szacunkowy domu, wycena domu do sprzedaży, wycena domu do kredytu, wycena budynku mieszkalnego, wycena domu Grójec",
    h1: "Wycena domu",
    h1Strong: "w Grójcu",
    lead: "Sporządzamy operaty szacunkowe domów jednorodzinnych, bliźniaków, szeregowców i innych budynków mieszkalnych, razem z działką, na której stoją. Operat określa wartość rynkową domu i jest dokumentem, który przyjmują banki, sądy, notariusze i urzędy.",
    serviceType: "Wycena nieruchomości zabudowanych budynkami mieszkalnymi",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena domu",
        paragraphs: [
          "Wartość domu ustalamy zawsze do konkretnego celu, bo od niego zależy zakres operatu.",
        ],
        list: [
          "Sprzedaż lub zakup domu",
          "Kredyt hipoteczny, także na budowę lub rozbudowę domu",
          "Spadek, darowizna i zachowek, także na potrzeby urzędu skarbowego",
          "Podział majątku po rozwodzie i zniesienie współwłasności",
          "Postępowania sądowe i egzekucyjne",
          "Ubezpieczenie domu, gdy potrzebna jest wartość odtworzeniowa",
          "Opłata adiacencka i renta planistyczna",
        ],
      },
      {
        heading: "Jakie domy wyceniamy",
        list: [
          "Domy jednorodzinne wolnostojące",
          "Bliźniaki i domy w zabudowie szeregowej",
          "Domy w budowie i domy do remontu",
          "Domy letniskowe i rekreacyjne",
          "Siedliska i domy na wsi",
          "Dwory i wille",
        ],
      },
      {
        heading: "Od czego zależy wartość domu",
        list: [
          "Lokalizacja i otoczenie",
          "Powierzchnia użytkowa i układ pomieszczeń",
          "Wielkość i kształt działki",
          "Stan techniczny i standard wykończenia",
          "Rok budowy i technologia, np. dom murowany lub drewniany",
          "Instalacje i ogrzewanie, np. pompa ciepła lub fotowoltaika",
          "Dostęp do drogi i mediów",
          "Stan prawny, np. służebności i hipoteki",
        ],
      },
      {
        heading: "Jak wyceniamy dom",
        paragraphs: [
          "Domy wyceniamy najczęściej podejściem porównawczym. Zestawiamy je z transakcjami podobnych domów z rejestru cen nieruchomości i korygujemy ceny o różnice w położeniu, wielkości, stanie i standardzie.",
          "Gdy podobnych transakcji jest mało albo wymaga tego cel wyceny, np. ubezpieczenie, stosujemy podejście kosztowe: ustalamy koszt odtworzenia budynku z uwzględnieniem jego zużycia. Przed sporządzeniem operatu oglądamy dom na miejscu, w środku i na zewnątrz.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny domu przydadzą się:"],
        list: [
          "Numer księgi wieczystej",
          "Wypis i wyrys z ewidencji gruntów i budynków",
          "Projekt lub dokumentacja techniczna budynku, jeśli jest",
          "Pozwolenie na budowę albo zgłoszenie oraz pozwolenie na użytkowanie, jeśli są",
          "Wypis z miejscowego planu albo decyzja o warunkach zabudowy, jeśli jest",
          "Informacje o remontach i modernizacjach",
        ],
      },
      {
        heading: "Ile kosztuje wycena domu",
        paragraphs: [
          "Cena zależy od celu wyceny, wielkości domu i działki oraz od dokumentów, które są dostępne. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czym różni się wartość rynkowa domu od odtworzeniowej?",
        answer:
          "Wartość rynkowa to cena, jaką dom najpewniej osiągnąłby przy sprzedaży. Wartość odtworzeniowa to koszt postawienia takiego samego budynku od nowa, pomniejszony o jego zużycie. Do sprzedaży, kredytu i spadku zwykle potrzebna jest wartość rynkowa, a do ubezpieczenia często odtworzeniowa.",
      },
      {
        question: "Czy wycena domu obejmuje działkę?",
        answer:
          "Tak. Dom i działka, na której stoi, to jedna nieruchomość, więc operat obejmuje oba. Wartość samego budynku można w razie potrzeby pokazać osobno, np. do ubezpieczenia.",
      },
      {
        question: "Czy można wycenić dom w budowie?",
        answer:
          "Tak. Wyceniamy też domy w trakcie budowy, np. do kredytu albo do podziału majątku. Operat opisuje wtedy stan budowy z dnia oględzin.",
      },
    ],
    related: [
      "wycena-mieszkania",
      "operat-szacunkowy-do-kredytu",
      "wycena-do-spadku-i-darowizny",
      "wycena-dzialki",
    ],
  },
  "wycena-mieszkania": {
    title: "Wycena mieszkania – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty szacunkowe mieszkań: własnościowych, spółdzielczych i komunalnych. Do sprzedaży, kredytu, spadku i podziału majątku.",
    keywords:
      "wycena mieszkania, wycena mieszkania przez rzeczoznawcę, operat szacunkowy mieszkania, wycena mieszkania do kredytu, wycena mieszkania do spadku, wycena spółdzielczego prawa do lokalu, wycena mieszkania komunalnego, wycena mieszkania Grójec",
    h1: "Wycena mieszkania",
    h1Strong: "w Grójcu",
    lead: "Sporządzamy operaty szacunkowe mieszkań z odrębną własnością, ze spółdzielczym własnościowym prawem do lokalu i mieszkań komunalnych. Operat określa wartość rynkową lokalu i jest dokumentem, który przyjmują banki, sądy, notariusze i urzędy.",
    serviceType: "Wycena lokali mieszkalnych",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena mieszkania",
        list: [
          "Sprzedaż lub zakup mieszkania",
          "Kredyt hipoteczny na zakup mieszkania albo pod jego zabezpieczenie",
          "Spadek, darowizna i zachowek, także na potrzeby urzędu skarbowego",
          "Podział majątku po rozwodzie i zniesienie współwłasności",
          "Postępowania sądowe i egzekucyjne",
          "Wykup mieszkania komunalnego",
        ],
      },
      {
        heading: "Jakie mieszkania wyceniamy",
        list: [
          "Mieszkania z odrębną własnością i własną księgą wieczystą",
          "Spółdzielcze własnościowe prawo do lokalu, także bez księgi wieczystej",
          "Mieszkania komunalne",
          "Mieszkania w blokach i kamienicach",
          "Mieszkania w nowych budynkach",
          "Mieszkania z garażem, miejscem postojowym lub komórką lokatorską",
        ],
      },
      {
        heading: "Od czego zależy wartość mieszkania",
        list: [
          "Lokalizacja: miejscowość, okolica, dojazd i sąsiedztwo",
          "Powierzchnia i układ pomieszczeń",
          "Piętro i winda",
          "Stan techniczny i standard wykończenia",
          "Rok budowy i stan budynku",
          "Balkon, piwnica, komórka lokatorska, miejsce postojowe",
          "Rodzaj prawa do lokalu",
        ],
      },
      {
        heading: "Jak wyceniamy mieszkanie",
        paragraphs: [
          "Mieszkania wyceniamy prawie zawsze podejściem porównawczym. Analizujemy ceny transakcyjne podobnych lokali z rejestru cen nieruchomości, a potem korygujemy je o różnice w położeniu, powierzchni, piętrze, stanie i standardzie.",
          "Przy odrębnej własności wartość obejmuje też udział w nieruchomości wspólnej, czyli w gruncie i częściach budynku, które służą wszystkim mieszkańcom. Przed sporządzeniem operatu oglądamy mieszkanie na miejscu.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny mieszkania przydadzą się:"],
        list: [
          "Numer księgi wieczystej, jeśli lokal ją ma",
          "Przy mieszkaniu spółdzielczym bez księgi: zaświadczenie ze spółdzielni o prawie do lokalu",
          "Akt notarialny albo inny dokument nabycia",
          "Rzut lub plan mieszkania, jeśli jest",
          "Informacje o remontach",
        ],
      },
      {
        heading: "Ile kosztuje wycena mieszkania",
        paragraphs: [
          "Cena zależy od celu wyceny, wielkości mieszkania i rodzaju prawa do lokalu. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy można wycenić mieszkanie spółdzielcze bez księgi wieczystej?",
        answer:
          "Tak. Spółdzielcze własnościowe prawo do lokalu nie musi mieć księgi wieczystej. Prawo do mieszkania potwierdza wtedy zaświadczenie ze spółdzielni, a wycenę sporządzamy tak samo jak dla innych mieszkań.",
      },
      {
        question: "Czy wycena mieszkania obejmuje meble?",
        answer:
          "Nie. Operat szacunkowy obejmuje lokal razem z tym, co jest z nim trwale związane, ale bez mebli i sprzętów ruchomych. Gdy potrzebna jest ich wartość, np. do podziału majątku, możemy wycenić je osobno jako ruchomości.",
      },
      {
        question: "Dlaczego wartość z operatu różni się od cen z ogłoszeń?",
        answer:
          "Ceny w ogłoszeniach to oczekiwania sprzedających. W operacie korzystamy z cen transakcyjnych, czyli kwot, za które podobne mieszkania rzeczywiście zostały sprzedane. Dlatego wartość z operatu bywa inna niż ceny z portali ogłoszeniowych.",
      },
    ],
    related: ["wycena-domu", "operat-szacunkowy-do-kredytu", "wycena-do-spadku-i-darowizny"],
  },
  "operat-szacunkowy-do-kredytu": {
    title: "Operat szacunkowy do kredytu – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty szacunkowe do kredytu hipotecznego. Uprawnienia do wycen dla banków i miejsce na liście rzeczoznawców ZBP.",
    keywords:
      "operat szacunkowy do kredytu, operat szacunkowy do kredytu hipotecznego, wycena nieruchomości do kredytu, operat do banku, rzeczoznawca do kredytu hipotecznego, wycena do kredytu Grójec",
    h1: "Operat szacunkowy",
    h1Strong: "do kredytu hipotecznego",
    lead: "Sporządzamy operaty szacunkowe nieruchomości, które są zabezpieczeniem kredytu hipotecznego: mieszkań, domów, działek i lokali użytkowych. Posiadamy uprawnienia do wycen dla potrzeb zabezpieczenia wierzytelności bankowych i jesteśmy na liście rzeczoznawców rekomendowanych przez Związek Banków Polskich.",
    serviceType: "Wycena nieruchomości dla potrzeb zabezpieczenia wierzytelności",
    sections: [
      {
        heading: "Kiedy bank wymaga operatu",
        paragraphs: [
          "Bank udziela kredytu hipotecznego pod zabezpieczenie nieruchomości, więc musi znać jej wartość. Operat szacunkowy jest potrzebny najczęściej przy:",
        ],
        list: [
          "Zakupie mieszkania lub domu z rynku wtórnego",
          "Kredycie na budowę domu",
          "Kredycie pod zabezpieczenie posiadanej nieruchomości",
          "Refinansowaniu kredytu albo przeniesieniu go do innego banku",
          "Zmianie zabezpieczenia kredytu",
        ],
      },
      {
        heading: "Jakie nieruchomości wyceniamy do kredytu",
        list: [
          "Mieszkania, także ze spółdzielczym własnościowym prawem do lokalu",
          "Domy jednorodzinne, także w budowie",
          "Działki budowlane",
          "Lokale użytkowe i nieruchomości komercyjne",
          "Gospodarstwa rolne",
        ],
      },
      {
        heading: "Nasze uprawnienia do wycen dla banków",
        list: [
          "Uprawnienia do sporządzania wycen dla potrzeb zabezpieczenia wierzytelności bankowych nr 418",
          "Uprawnienia do sporządzania wyceny dla potrzeb zabezpieczenia wierzytelności nr 10/2018",
          "Miejsce na liście rzeczoznawców rekomendowanych do wycen dla sektora bankowego przez Związek Banków Polskich",
          "Uprawnienia do szacowania nieruchomości nr 6031",
        ],
        after: [
          "Operat przygotowujemy tak, żeby spełniał wymagania, jakie banki stawiają wycenom do zabezpieczenia kredytu.",
        ],
      },
      {
        heading: "Jak to wygląda krok po kroku",
        paragraphs: [
          "Najpierw sprawdź w banku, czy przyjmuje operaty od rzeczoznawców spoza własnej listy i czy ma dodatkowe wymagania. Potem ustalamy termin oględzin i potrzebne dokumenty. Gotowy operat przekazujesz do banku razem z wnioskiem kredytowym.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do operatu do kredytu przydadzą się:"],
        list: [
          "Numer księgi wieczystej",
          "Umowa przedwstępna albo deweloperska, jeśli kupujesz nieruchomość",
          "Wypis i wyrys z ewidencji gruntów i budynków",
          "Przy domu w budowie: pozwolenie na budowę i projekt",
          "Wymagania lub formularz banku, jeśli bank je przekazał",
        ],
      },
      {
        heading: "Ile kosztuje operat do kredytu",
        paragraphs: [
          "Cena zależy od rodzaju i wielkości nieruchomości. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy każdy bank przyjmie operat od TOLEMA?",
        answer:
          "Banki różnie podchodzą do wycen. Część przyjmuje operaty od każdego rzeczoznawcy z odpowiednimi uprawnieniami, a część zleca wycenę tylko rzeczoznawcom z własnej listy. Dlatego przed zleceniem warto zapytać w banku, czy przyjmie operat sporządzony przez nas.",
      },
      {
        question: "Jak długo bank honoruje operat szacunkowy?",
        answer:
          "Operat może być wykorzystywany przez 12 miesięcy od daty sporządzenia, chyba że zmieniły się istotne okoliczności. Bank może jednak wymagać nowszej wyceny, więc warto to sprawdzić przed złożeniem wniosku.",
      },
      {
        question: "Kto płaci za operat do kredytu?",
        answer:
          "Zwykle osoba, która ubiega się o kredyt. Zasady zależą od banku: niektóre banki same zlecają wycenę i doliczają jej koszt do opłat kredytowych.",
      },
    ],
    related: ["wycena-mieszkania", "wycena-domu", "wycena-dzialki"],
  },
  "wycena-do-spadku-i-darowizny": {
    title: "Wycena do spadku i darowizny – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty szacunkowe do spadku, działu spadku, zachowku i darowizny, także dla urzędu skarbowego i sądu.",
    keywords:
      "wycena nieruchomości do spadku, wycena spadku do urzędu skarbowego, wycena nieruchomości do działu spadku, wycena do zachowku, wycena nieruchomości do darowizny, operat szacunkowy spadek, wycena spadku na jaki dzień",
    h1: "Wycena nieruchomości",
    h1Strong: "do spadku i darowizny",
    lead: "Sporządzamy operaty szacunkowe mieszkań, domów, działek i gospodarstw rolnych na potrzeby spadku, działu spadku, zachowku i darowizny. Operat przyda się w urzędzie skarbowym, u notariusza i w sądzie.",
    serviceType: "Wycena nieruchomości do celów spadkowych i darowizn",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Dział spadku między spadkobiercami, u notariusza albo w sądzie",
          "Zachowek, gdy trzeba ustalić wartość spadku albo darowizny",
          "Spłaty i dopłaty między spadkobiercami",
          "Darowizna nieruchomości, np. w rodzinie",
          "Spór z urzędem skarbowym o wartość podaną w zeznaniu podatkowym",
          "Zniesienie współwłasności po spadku",
        ],
      },
      {
        heading: "Wycena dla urzędu skarbowego",
        paragraphs: [
          "Wartość spadku albo darowizny podaje się w zeznaniu podatkowym i powinna ona odpowiadać cenom rynkowym. Ustala się ją według stanu nieruchomości z dnia nabycia i cen rynkowych z dnia powstania obowiązku podatkowego.",
          "Jeśli urząd uzna podaną wartość za zaniżoną, może wezwać do jej zmiany albo powołać biegłego. Gdy wartość z opinii biegłego okaże się znacznie wyższa, kosztami opinii obciąża podatnika. Operat sporządzony przez rzeczoznawcę pomaga od razu podać właściwą wartość.",
        ],
      },
      {
        heading: "Wycena do działu spadku i zachowku",
        paragraphs: [
          "Przy dziale spadku wartość nieruchomości pozwala ustalić spłaty i dopłaty między spadkobiercami. Wycenę może zlecić jedna ze stron, wszyscy spadkobiercy wspólnie albo sąd lub notariusz.",
          "Przy zachowku wartość spadku ustala się według stanu z dnia otwarcia spadku, ale według cen z dnia, w którym ustala się zachowek. Darowizny dolicza się według ich stanu z chwili dokonania i cen z chwili ustalania zachowku.",
        ],
      },
      {
        heading: "Co wyceniamy",
        list: [
          "Mieszkania i spółdzielcze prawa do lokalu",
          "Domy razem z działkami",
          "Działki budowlane, rolne i leśne",
          "Gospodarstwa rolne i sady",
          "Lokale użytkowe i nieruchomości komercyjne",
          "Maszyny, pojazdy i wyposażenie, które wchodzą w skład spadku",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny przydadzą się:"],
        list: [
          "Numer księgi wieczystej",
          "Postanowienie sądu o stwierdzeniu nabycia spadku albo akt poświadczenia dziedziczenia, jeśli już jest",
          "Umowa darowizny albo jej projekt",
          "Data otwarcia spadku albo dokonania darowizny",
          "Wypis i wyrys z ewidencji gruntów i budynków",
        ],
      },
      {
        heading: "Ile kosztuje wycena do spadku",
        paragraphs: [
          "Cena zależy od celu wyceny oraz od liczby i rodzaju nieruchomości. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Na jaki dzień wycenia się nieruchomość ze spadku dla urzędu skarbowego?",
        answer:
          "Według stanu nieruchomości z dnia nabycia i cen rynkowych z dnia powstania obowiązku podatkowego. To, który dzień jest dniem powstania obowiązku, zależy od sposobu nabycia spadku, więc warto go potwierdzić w urzędzie skarbowym albo u notariusza.",
      },
      {
        question: "Na jaki dzień wycenia się nieruchomość do zachowku?",
        answer:
          "Według jej stanu z dnia otwarcia spadku, czyli śmierci spadkodawcy, ale według cen z dnia, w którym ustala się zachowek. Tak przyjmuje orzecznictwo Sądu Najwyższego.",
      },
      {
        question: "Co, jeśli spadkobiercy nie zgadzają się co do wartości?",
        answer:
          "Każdy ze spadkobierców może zlecić własny operat. Gdy sprawa trafi do sądu, a strony nadal się spierają, sąd zwykle powołuje biegłego, który sporządza opinię o wartości nieruchomości.",
      },
    ],
    related: [
      "wycena-mieszkania",
      "wycena-domu",
      "wycena-gospodarstwa-rolnego-i-sadu",
      "wycena-dzialki",
    ],
  },
};
