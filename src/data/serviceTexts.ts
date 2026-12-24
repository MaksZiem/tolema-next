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
      "sluzebnosc-przesylu",
      "operat-szacunkowy-do-kredytu",
      "wycena-do-spadku-i-darowizny",
      "wycena-dla-urzedu",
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
    related: [
      "wycena-dzialki",
      "wycena-maszyn-i-urzadzen",
      "wycena-do-spadku-i-darowizny",
      "wycena-do-podzialu-majatku",
    ],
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
      "wycena-dzialki",
      "operat-szacunkowy-do-kredytu",
      "wycena-do-spadku-i-darowizny",
      "wycena-do-podzialu-majatku",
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
    related: [
      "wycena-domu",
      "operat-szacunkowy-do-kredytu",
      "wycena-do-spadku-i-darowizny",
      "wycena-do-podzialu-majatku",
      "kosztorysy-i-szkody",
    ],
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
    related: [
      "wycena-mieszkania",
      "wycena-domu",
      "wycena-dzialki",
      "wycena-nieruchomosci-komercyjnych",
    ],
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
      "wycena-do-podzialu-majatku",
    ],
  },
  "wycena-maszyn-i-urzadzen": {
    title: "Wycena maszyn i urządzeń – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia maszyny rolnicze, budowlane i przemysłowe, linie technologiczne i wyposażenie: do sprzedaży, ubezpieczenia, sądu i podziału majątku.",
    keywords:
      "wycena maszyn i urządzeń, wycena maszyn rolniczych, wycena maszyn budowlanych, wycena ciągnika, wycena koparki, wycena linii technologicznej, wycena środków trwałych, rzeczoznawca maszyn i urządzeń, wycena wyposażenia",
    h1: "Wycena maszyn",
    h1Strong: "i urządzeń",
    lead: "Posiadamy uprawnienia do szacowania ruchomości, maszyn, urządzeń i środków technicznych. Wyceniamy pojedyncze maszyny, całe parki maszynowe i linie technologiczne, a także wyposażenie firm, gabinetów i domów.",
    serviceType: "Wycena maszyn, urządzeń i ruchomości",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena maszyn",
        list: [
          "Sprzedaż, zakup i likwidacja majątku",
          "Ubezpieczenie maszyn i urządzeń",
          "Postępowania sądowe i egzekucyjne",
          "Inwentaryzacja środków trwałych",
          "Aport maszyn do spółki",
          "Podział majątku i spadek",
          "Podatek od zakupu używanej maszyny, gdy urząd skarbowy kwestionuje jej wartość",
        ],
      },
      {
        heading: "Jakie maszyny wyceniamy",
        list: [
          "Maszyny rolnicze i sadownicze, ciągniki",
          "Maszyny budowlane i drogowe: koparki, koparko-ładowarki, ładowarki",
          "Maszyny przemysłowe, linie i ciągi technologiczne",
          "Wózki widłowe i podnośniki",
          "Maszyny leśne i maszyny przemysłu drzewnego",
          "Samochody specjalistyczne, pojazdy nietypowe, naczepy, przyczepy i cysterny",
          "Tabor kolejowy: lokomotywy i wagony",
          "Urządzenia miernicze i pomiarowe, środki trwałe i niskocenne",
        ],
      },
      {
        heading: "Wyposażenie i inne ruchomości",
        paragraphs: [
          "Wyceniamy też wyposażenie i inne ruchomości, pojedynczo albo w ramach inwentaryzacji całego majątku ruchomego:",
        ],
        list: [
          "Wyposażenie mieszkań i domów, sprzęt RTV, AGD i komputerowy",
          "Wyposażenie warsztatów i parków maszynowych",
          "Sprzęt medyczny i stomatologiczny, wyposażenie gabinetów i przychodni",
          "Wyposażenie salonów kosmetycznych, siłowni i myjni",
          "Stany magazynowe",
          "Jachty i sprzęt wodny",
        ],
      },
      {
        heading: "Od czego zależy wartość maszyny",
        list: [
          "Marka, model i rok produkcji",
          "Liczba motogodzin albo przebieg",
          "Stan techniczny i zużycie",
          "Osprzęt i wyposażenie dodatkowe",
          "Historia napraw i serwisu",
          "Popyt na rynku używanych maszyn",
        ],
      },
      {
        heading: "Jak wyceniamy maszyny",
        paragraphs: [
          "Najczęściej stosujemy podejście porównawcze. Zestawiamy maszynę z cenami podobnych maszyn na rynku wtórnym i uwzględniamy różnice w wieku, stanie i wyposażeniu.",
          "Gdy maszyna jest nietypowa albo rynek wtórny jest mały, np. przy liniach technologicznych, stosujemy podejście kosztowe: ustalamy koszt nowej maszyny o podobnych parametrach i pomniejszamy go o zużycie. Wycena opiera się na oględzinach maszyny i jej dokumentacji.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny maszyn przydadzą się:"],
        list: [
          "Wykaz maszyn z marką, modelem, rokiem produkcji i numerem seryjnym",
          "Dowód rejestracyjny, jeśli maszyna go ma",
          "Faktura albo umowa zakupu",
          "Książka serwisowa i dokumenty napraw",
          "Przy środkach trwałych: ewidencja środków trwałych",
        ],
      },
      {
        heading: "Ile kosztuje wycena maszyn",
        paragraphs: [
          "Cena zależy od liczby i rodzaju maszyn oraz od celu wyceny. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy wyceniacie cały park maszynowy naraz?",
        answer:
          "Tak. Wyceniamy zarówno pojedyncze maszyny, jak i całe parki maszynowe oraz linie technologiczne.",
      },
      {
        question: "Czy wycena przyda się przy podatku od zakupu używanej maszyny?",
        answer:
          "Tak. Przy zakupie używanej maszyny, np. od osoby prywatnej, podatek od czynności cywilnoprawnych liczy się od jej wartości rynkowej. Jeśli urząd skarbowy uzna podaną wartość za zaniżoną, wycena pomaga ją uzasadnić.",
      },
      {
        question: "Czy maszyny rolnicze można wycenić razem z gospodarstwem?",
        answer:
          "Tak. Maszyny wyceniamy osobno albo razem z gospodarstwem rolnym, więc całe gospodarstwo i sprzęt można wycenić w jednej firmie.",
      },
    ],
    related: [
      "wycena-gospodarstwa-rolnego-i-sadu",
      "wycena-przedsiebiorstwa",
      "wycena-do-podzialu-majatku",
      "kosztorysy-i-szkody",
    ],
  },
  "kosztorysy-i-szkody": {
    title: "Kosztorysy i szacowanie szkód – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza kosztorysy szkód po zalaniu i pożarze, kosztorysy ubezpieczeniowe oraz kosztorysy wad i błędów wykonawcy, także do sądu.",
    keywords:
      "kosztorys po zalaniu, kosztorys po zalaniu mieszkania, kosztorys szkody, kosztorys naprawy, kosztorys ubezpieczeniowy, kosztorys szkody pożarowej, kosztorys wad budowlanych, kosztorys powykonawczy, szacowanie szkód",
    h1: "Kosztorysy",
    h1Strong: "i szacowanie szkód",
    lead: "Sporządzamy kosztorysy napraw i szacunki szkód po zalaniu, pożarze i innych zdarzeniach, a także kosztorysy wad i błędów wykonawców. Przydają się w rozmowie z ubezpieczycielem, w sporze z wykonawcą i w sądzie. Mamy doświadczenie w sprawach sądowych dotyczących błędów wykonawczych i zalań.",
    serviceType: "Kosztorysowanie i szacowanie szkód",
    sections: [
      {
        heading: "Kiedy potrzebny jest kosztorys",
        list: [
          "Zalanie mieszkania, sufitu, łazienki albo domu",
          "Pożar i inne zdarzenia losowe",
          "Odszkodowanie z ubezpieczenia, gdy kwota od ubezpieczyciela wydaje się za niska",
          "Roszczenie wobec sprawcy szkody, np. sąsiada z góry",
          "Wady i błędy wykonawcy, nienależyte wykonanie prac",
          "Rozliczenie z wykonawcą za wykonane prace",
          "Spór sądowy o szkodę albo o wynagrodzenie wykonawcy",
        ],
      },
      {
        heading: "Jakie kosztorysy sporządzamy",
        list: [
          "Kosztorys szkody: koszt przywrócenia stanu sprzed zdarzenia",
          "Kosztorys ubezpieczeniowy, do zgłoszenia szkody albo odwołania od decyzji ubezpieczyciela",
          "Kosztorys naprawy wad i usunięcia błędów wykonawczych",
          "Kosztorys powykonawczy: wartość prac, które faktycznie wykonano",
          "Kosztorys poszczególnych prac budowlanych",
          "Kosztorys dla banku",
        ],
      },
      {
        heading: "Jak sporządzamy kosztorys",
        paragraphs: [
          "Zaczynamy od oględzin i zdjęć uszkodzeń. Potem ustalamy zakres prac potrzebnych do naprawy, liczymy ich ilość i wyceniamy je według aktualnych cen robót budowlanych i materiałów.",
          "Kosztorys pokazuje każdą pozycję osobno: robociznę, materiały i sprzęt. Dzięki temu łatwo go porównać z wyceną ubezpieczyciela albo z rozliczeniem wykonawcy.",
        ],
      },
      {
        heading: "Spór z ubezpieczycielem albo wykonawcą",
        paragraphs: [
          "Ubezpieczyciel sam wycenia szkodę i nie zawsze uwzględnia wszystkie potrzebne prace. Niezależny kosztorys pomaga sprawdzić, czy odszkodowanie pokrywa rzeczywisty koszt naprawy, i może być podstawą odwołania albo pozwu.",
          "W sporze z wykonawcą kosztorys pokazuje, ile kosztuje usunięcie wad albo ile są warte prace, które faktycznie wykonano.",
        ],
      },
      {
        heading: "Szkody w wyposażeniu i drzewostanie",
        paragraphs: [
          "Szacujemy też szkody w wyposażeniu, meblach i sprzęcie, np. po zalaniu albo pożarze, a także szkody w drzewostanie i utracone korzyści.",
        ],
      },
      {
        heading: "Co przygotować",
        paragraphs: ["Do kosztorysu przydadzą się:"],
        list: [
          "Zdjęcia szkody, najlepiej zrobione zaraz po zdarzeniu",
          "Protokół szkody i decyzja ubezpieczyciela, jeśli są",
          "Umowa z wykonawcą, kosztorys ofertowy i protokoły odbioru, jeśli spór dotyczy wykonawcy",
          "Rachunki i dokumenty zakupu zniszczonych rzeczy",
        ],
      },
      {
        heading: "Ile kosztuje kosztorys",
        paragraphs: [
          "Cena zależy od zakresu szkody albo prac i od celu kosztorysu. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy można podważyć wycenę szkody przez ubezpieczyciela?",
        answer:
          "Tak. Jeśli odszkodowanie jest za niskie, można złożyć odwołanie do ubezpieczyciela, a potem skierować sprawę do sądu. Niezależny kosztorys pokazuje rzeczywisty koszt naprawy i jest argumentem w obu przypadkach.",
      },
      {
        question: "Czy z naprawą trzeba czekać na kosztorys?",
        answer:
          "Najlepiej, żeby kosztorys powstał przed naprawą, bo wtedy uszkodzenia można obejrzeć i udokumentować. Jeśli naprawa już się odbyła, ważne są zdjęcia, rachunki i opis wykonanych prac.",
      },
      {
        question: "Czy kosztorys przyda się w sądzie?",
        answer:
          "Tak. Kosztorys pomaga wyliczyć i uzasadnić kwotę roszczenia w pozwie. Gdy strony spierają się co do wysokości szkody, sąd zwykle powołuje biegłego.",
      },
    ],
    related: ["wycena-mieszkania", "wycena-domu", "wycena-maszyn-i-urzadzen"],
  },
  "sluzebnosc-przesylu": {
    title: "Wycena służebności przesyłu – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia wynagrodzenie za służebność przesyłu i za bezumowne korzystanie z gruntu pod liniami energetycznymi, gazociągami i wodociągami.",
    keywords:
      "służebność przesyłu, wycena służebności przesyłu, wynagrodzenie za służebność przesyłu, służebność przesyłu cena za m2, operat szacunkowy służebność przesyłu, odszkodowanie za słup na działce, linia energetyczna na działce odszkodowanie, bezumowne korzystanie z nieruchomości",
    h1: "Wycena służebności",
    h1Strong: "przesyłu",
    lead: "Przez wiele działek biegną linie energetyczne, gazociągi, wodociągi albo kanalizacja. Właściciel gruntu może domagać się za to wynagrodzenia. Sporządzamy operaty szacunkowe, które określają wynagrodzenie za ustanowienie służebności przesyłu i za bezumowne korzystanie z gruntu w przeszłości.",
    serviceType: "Wycena służebności przesyłu",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Negocjacje z przedsiębiorstwem przesyłowym, np. energetycznym albo gazowniczym",
          "Sprawa sądowa o ustanowienie służebności przesyłu",
          "Roszczenie o wynagrodzenie za bezumowne korzystanie z gruntu",
          "Nowa inwestycja, np. budowa linii albo gazociągu przez działkę",
          "Sprzedaż działki, przez którą biegnie sieć",
          "Spadek i podział majątku, gdy działka jest obciążona",
        ],
      },
      {
        heading: "Jakie urządzenia przesyłowe",
        list: [
          "Linie energetyczne napowietrzne i kablowe, słupy i stacje transformatorowe",
          "Gazociągi",
          "Wodociągi i kanalizacja",
          "Ciepłociągi",
          "Sieci telekomunikacyjne",
        ],
      },
      {
        heading: "Od czego zależy wysokość wynagrodzenia",
        list: [
          "Rodzaj urządzenia i jego parametry, np. napięcie linii",
          "Szerokość pasa gruntu, w którym korzystanie jest ograniczone",
          "Wartość rynkowa gruntu",
          "Przeznaczenie działki w planie miejscowym, np. pod zabudowę",
          "Zakres ograniczeń, np. zakaz zabudowy albo nasadzeń",
          "Okres korzystania z gruntu bez tytułu prawnego, przy bezumownym korzystaniu",
        ],
      },
      {
        heading: "Jak wyceniamy służebność przesyłu",
        paragraphs: [
          "Najpierw ustalamy wartość rynkową działki i pas gruntu, w którym urządzenie przesyłowe ogranicza korzystanie z niej. Potem określamy, o ile służebność zmniejsza wartość nieruchomości i jak bardzo ogranicza właściciela.",
          "Przy bezumownym korzystaniu ustalamy, ile wynosiłoby wynagrodzenie, gdyby przedsiębiorstwo korzystało z gruntu na podstawie umowy, za okres, którego dotyczy roszczenie.",
        ],
      },
      {
        heading: "Inne służebności, które wyceniamy",
        list: [
          "Droga konieczna",
          "Służebność przejazdu i przechodu",
          "Inne służebności gruntowe",
          "Służebności osobiste, np. służebność mieszkania",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny służebności przydadzą się:"],
        list: [
          "Numer księgi wieczystej",
          "Wypis i wyrys z ewidencji gruntów",
          "Mapa z przebiegiem sieci, np. mapa zasadnicza, jeśli jest",
          "Wypis z miejscowego planu albo decyzja o warunkach zabudowy, jeśli jest",
          "Korespondencja z przedsiębiorstwem przesyłowym, jeśli była",
        ],
      },
      {
        heading: "Ile kosztuje wycena służebności przesyłu",
        paragraphs: [
          "Cena zależy od wielkości działki, rodzaju i długości sieci oraz od tego, czy trzeba wycenić też bezumowne korzystanie. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Ile wynosi wynagrodzenie za m² pod linią energetyczną?",
        answer:
          "Nie ma jednej stawki. Wysokość zależy od wartości gruntu, przeznaczenia działki, rodzaju urządzenia i szerokości pasa ograniczeń, dlatego każdą działkę wyceniamy osobno.",
      },
      {
        question: "Czy wynagrodzenie za służebność przesyłu jest jednorazowe?",
        answer:
          "Może być jednorazowe albo okresowe, np. roczne. Sposób zapłaty ustalają strony w umowie, a w sporze decyduje sąd.",
      },
      {
        question: "Czy operat przesądza, że wynagrodzenie mi się należy?",
        answer:
          "Nie. Operat określa wysokość wynagrodzenia. To, czy roszczenie przysługuje, np. gdy przedsiębiorstwo powołuje się na zasiedzenie służebności, jest kwestią prawną, którą rozstrzyga sąd.",
      },
    ],
    related: ["wycena-dzialki", "wycena-gospodarstwa-rolnego-i-sadu", "wycena-dla-urzedu"],
  },
  "wycena-do-podzialu-majatku": {
    title: "Wycena do podziału majątku – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia majątek do podziału po rozwodzie i do zniesienia współwłasności: nieruchomości, maszyny, wyposażenie i firmy.",
    keywords:
      "wycena do podziału majątku, wycena nieruchomości do podziału majątku, wycena domu do podziału majątku, wycena mieszkania do podziału majątku, operat szacunkowy podział majątku, podział majątku po rozwodzie wycena, wycena do zniesienia współwłasności",
    h1: "Wycena",
    h1Strong: "do podziału majątku",
    lead: "Wyceniamy majątek do podziału po rozwodzie, separacji albo ustanowieniu rozdzielności majątkowej, a także do zniesienia współwłasności. Sporządzamy operaty szacunkowe nieruchomości i wyceniamy maszyny, wyposażenie oraz firmy, więc cały majątek można wycenić w jednej firmie.",
    serviceType: "Wycena majątku do podziału i zniesienia współwłasności",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Podział majątku wspólnego po rozwodzie albo separacji",
          "Podział majątku po ustanowieniu rozdzielności majątkowej",
          "Zniesienie współwłasności, np. domu należącego do rodzeństwa",
          "Spłata jednego z małżonków albo współwłaścicieli",
          "Rozliczenie nakładów z majątku osobistego na wspólny i odwrotnie",
          "Podział majątku u notariusza albo w sądzie",
        ],
      },
      {
        heading: "Co wyceniamy",
        list: [
          "Mieszkania, domy i działki",
          "Gospodarstwa rolne i sady",
          "Lokale użytkowe i nieruchomości komercyjne",
          "Maszyny, urządzenia i środki techniczne",
          "Wyposażenie domu, mieszkania albo warsztatu",
          "Przedsiębiorstwa, udziały w spółkach i działalność gospodarczą",
        ],
      },
      {
        heading: "Na jaki dzień wycenia się majątek",
        paragraphs: [
          "Przy podziale majątku wspólnego przyjmuje się stan składników majątku z dnia ustania wspólności majątkowej, np. z dnia uprawomocnienia się wyroku rozwodowego, i ceny z dnia dokonywania podziału. Tak przyjmuje orzecznictwo Sądu Najwyższego.",
          "Jeśli po ustaniu wspólności jeden z małżonków np. wyremontował dom za własne pieniądze, wyceniamy dom według stanu sprzed remontu, ale po dzisiejszych cenach. Dlatego w zleceniu warto od razu podać właściwą datę i opisać zmiany, które zaszły później.",
        ],
      },
      {
        heading: "Kto może zlecić wycenę",
        paragraphs: [
          "Wycenę może zlecić jeden z małżonków albo współwłaścicieli, wszyscy wspólnie albo sąd. Wspólne zlecenie często ułatwia porozumienie, bo obie strony opierają się na tej samej wartości.",
          "Operat zamówiony przez jedną stronę przyda się w negocjacjach i przy ugodzie. W sporze sądowym sąd traktuje go jako stanowisko strony i zwykle powołuje biegłego.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny przydadzą się:"],
        list: [
          "Numery ksiąg wieczystych nieruchomości",
          "Wyrok rozwodowy albo umowa o rozdzielności majątkowej, z datą",
          "Lista ruchomości, maszyn i wyposażenia do wyceny",
          "Informacje o remontach, zwłaszcza tych po ustaniu wspólności",
          "Przy firmie: sprawozdania finansowe albo dane księgowe",
        ],
      },
      {
        heading: "Ile kosztuje wycena do podziału majątku",
        paragraphs: [
          "Cena zależy od tego, co i ile trzeba wycenić. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Na jaki dzień wycenia się dom do podziału majątku?",
        answer:
          "Według jego stanu z dnia ustania wspólności majątkowej, ale według cen z dnia dokonywania podziału. Remont zrobiony później za pieniądze jednego z małżonków nie podnosi więc wartości majątku wspólnego.",
      },
      {
        question: "Czy jeden z małżonków może sam zlecić wycenę?",
        answer:
          "Tak. Operat może zlecić każdy z małżonków. Pomaga ocenić, czy proponowana spłata jest uczciwa, i ułatwia ugodę. W sporze sądowym sąd zwykle powołuje biegłego.",
      },
      {
        question: "Czy wyceniacie też firmę należącą do małżonków?",
        answer:
          "Tak. Wyceniamy przedsiębiorstwa, udziały w spółkach i działalność gospodarczą, a także maszyny i wyposażenie firmy. Cały majątek do podziału można więc wycenić w jednej firmie.",
      },
    ],
    related: [
      "wycena-domu",
      "wycena-mieszkania",
      "wycena-do-spadku-i-darowizny",
      "wycena-przedsiebiorstwa",
    ],
  },
  "wycena-nieruchomosci-komercyjnych": {
    title: "Wycena nieruchomości komercyjnych – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia lokale użytkowe, biura, hale, magazyny, obiekty przemysłowe i specjalistyczne, a także czynsz najmu i dzierżawy.",
    keywords:
      "wycena nieruchomości komercyjnych, wycena lokalu użytkowego, wycena hali, wycena magazynu, wycena budynku biurowego, wycena nieruchomości przemysłowej, wycena hotelu, wycena czynszu najmu, wycena dzierżawy, operat szacunkowy lokalu użytkowego",
    h1: "Wycena nieruchomości",
    h1Strong: "komercyjnych",
    lead: "Sporządzamy operaty szacunkowe lokali użytkowych, biur, hal, magazynów, obiektów przemysłowych i nieruchomości specjalistycznych, takich jak hotele, restauracje czy stacje paliw. Wśród naszych uprawnień są uprawnienia CCIM Institute z Chicago do szacowania nieruchomości komercyjnych, nr 23496.",
    serviceType: "Wycena nieruchomości komercyjnych",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Sprzedaż, zakup i transakcje inwestycyjne",
          "Kredyt pod zabezpieczenie nieruchomości komercyjnej",
          "Aport nieruchomości do spółki",
          "Ustalenie czynszu najmu albo dzierżawy",
          "Ubezpieczenie budynków",
          "Podział majątku, spadek i spory wspólników",
          "Postępowania sądowe, egzekucyjne i administracyjne",
        ],
      },
      {
        heading: "Co wyceniamy",
        list: [
          "Lokale użytkowe: sklepy, biura, gabinety, lokale usługowe",
          "Budynki biurowe",
          "Hale produkcyjne i magazynowe",
          "Nieruchomości przemysłowe i budynki fabryczne",
          "Hotele, pensjonaty i restauracje",
          "Stacje paliw",
          "Obiekty sportowe i rekreacyjne",
          "Obiekty publiczne i zabytki",
        ],
      },
      {
        heading: "Od czego zależy wartość",
        list: [
          "Lokalizacja i dojazd, także dla ciężarówek",
          "Czynsze z umów najmu, okres umów i najemcy",
          "Stopień wynajęcia",
          "Stan techniczny i standard",
          "Funkcjonalność, np. wysokość hali, rampy, parking",
          "Koszty utrzymania",
          "Plan miejscowy i możliwość rozbudowy",
        ],
      },
      {
        heading: "Jak wyceniamy nieruchomości komercyjne",
        paragraphs: [
          "Nieruchomości, które przynoszą dochód z najmu, wyceniamy najczęściej podejściem dochodowym. Ustalamy czynsz rynkowy i koszty utrzymania, a potem przeliczamy dochód na wartość nieruchomości.",
          "Gdy na rynku są transakcje podobnych nieruchomości, stosujemy podejście porównawcze. Obiekty specjalistyczne, które rzadko zmieniają właściciela, wyceniamy zwykle podejściem kosztowym.",
        ],
      },
      {
        heading: "Wycena czynszu i dzierżawy",
        paragraphs: [
          "Określamy też rynkowy czynsz najmu i dzierżawy, np. przed zawarciem albo zmianą umowy, przy aktualizacji opłat albo w sporze z najemcą.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny przydadzą się:"],
        list: [
          "Numer księgi wieczystej",
          "Wypis i wyrys z ewidencji gruntów i budynków",
          "Dokumentacja techniczna i zestawienie powierzchni",
          "Umowy najmu i zestawienie czynszów, jeśli nieruchomość jest wynajęta",
          "Koszty utrzymania i podatek od nieruchomości",
          "Wypis z miejscowego planu albo decyzja o warunkach zabudowy, jeśli jest",
        ],
      },
      {
        heading: "Ile kosztuje wycena nieruchomości komercyjnej",
        paragraphs: [
          "Cena zależy od rodzaju i wielkości nieruchomości, liczby najemców i celu wyceny. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy wynajęty lokal jest wart tyle samo co pusty?",
        answer:
          "Nie zawsze. Przy wynajętej nieruchomości liczą się czynsze z umów i okres najmu. Przy pustej liczy się czynsz, który można uzyskać na rynku, i czas potrzebny na znalezienie najemcy.",
      },
      {
        question: "Czy wyceniacie obiekty nietypowe, np. hotele albo stacje paliw?",
        answer:
          "Tak. Wyceniamy też nieruchomości, które wymagają wiedzy branżowej: hotele i pensjonaty, restauracje, stacje paliw, obiekty sportowe, budynki fabryczne i zabytki.",
      },
      {
        question: "Czy operat lokalu użytkowego przyda się do kredytu?",
        answer:
          "Tak. Posiadamy uprawnienia do wycen dla potrzeb zabezpieczenia wierzytelności bankowych. Przed zleceniem warto zapytać w banku, czy przyjmie operat sporządzony przez nas.",
      },
    ],
    related: [
      "wycena-przedsiebiorstwa",
      "operat-szacunkowy-do-kredytu",
      "wycena-maszyn-i-urzadzen",
    ],
  },
  "wycena-przedsiebiorstwa": {
    title: "Wycena przedsiębiorstwa i udziałów – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca wycenia przedsiębiorstwa, udziały, działalności gospodarcze i wartości niematerialne: do sprzedaży, aportu, sukcesji i podziału majątku.",
    keywords:
      "wycena przedsiębiorstwa, wycena firmy, wycena spółki, wycena udziałów, wycena udziałów w spółce z o.o., wycena działalności gospodarczej, wycena przedsiębiorstwa do podziału majątku, wycena zorganizowanej części przedsiębiorstwa, wycena znaku towarowego",
    h1: "Wycena przedsiębiorstwa",
    h1Strong: "i udziałów",
    lead: "Wyceniamy przedsiębiorstwa, spółki, udziały i akcje, jednoosobowe działalności gospodarcze oraz wartości niematerialne. Wyceny przygotowujemy na potrzeby transakcji, postępowań sądowych i rozliczeń podatkowych. Stosujemy podejścia dochodowe, majątkowe i porównawcze.",
    serviceType: "Wycena przedsiębiorstw i udziałów",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Sprzedaż albo zakup firmy, udziałów lub akcji",
          "Przekazanie firmy następcy",
          "Aport przedsiębiorstwa albo jego zorganizowanej części do spółki",
          "Rozliczenie ze wspólnikiem, który odchodzi ze spółki",
          "Spory wspólników",
          "Podział majątku i spadek",
          "Restrukturyzacja i likwidacja spółki",
          "Rozliczenia podatkowe",
        ],
      },
      {
        heading: "Co wyceniamy",
        list: [
          "Przedsiębiorstwa i ich zorganizowane części",
          "Jednoosobowe działalności gospodarcze",
          "Udziały w spółkach z o.o. i akcje",
          "Znaki towarowe i marki",
          "Patenty i know-how",
          "Strony internetowe, domeny i sklepy internetowe",
        ],
      },
      {
        heading: "Od czego zależy wartość firmy",
        list: [
          "Zyski i przepływy pieniężne oraz ich stabilność",
          "Perspektywy branży i rynku",
          "Majątek firmy: nieruchomości, maszyny, zapasy",
          "Zadłużenie",
          "Klienci, umowy i pozycja na rynku",
          "Zależność firmy od właściciela",
        ],
      },
      {
        heading: "Jak wyceniamy przedsiębiorstwo",
        paragraphs: [
          "Podejście dochodowe opiera się na zyskach albo przepływach pieniężnych, jakie firma może przynosić w przyszłości. Podejście majątkowe ustala wartość składników majątku pomniejszoną o zobowiązania. Podejście porównawcze korzysta z cen, jakie płaci się za podobne firmy.",
          "Metodę dobieramy do celu wyceny i sytuacji firmy. Często łączymy kilka podejść, żeby wynik był wiarygodny.",
        ],
      },
      {
        heading: "Majątek firmy w jednej firmie",
        paragraphs: [
          "Posiadamy uprawnienia do szacowania nieruchomości oraz ruchomości, maszyn i urządzeń. Nieruchomości i park maszynowy firmy możemy więc wycenić w ramach wyceny całego przedsiębiorstwa albo osobno.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny przydadzą się:"],
        list: [
          "Sprawozdania finansowe z ostatnich lat albo księga przychodów i rozchodów",
          "Umowa spółki i odpis z KRS albo wpis do CEIDG",
          "Wykaz środków trwałych",
          "Numery ksiąg wieczystych nieruchomości firmy",
          "Informacje o zadłużeniu i najważniejszych umowach",
          "Plany i prognozy, jeśli są",
        ],
      },
      {
        heading: "Ile kosztuje wycena przedsiębiorstwa",
        paragraphs: [
          "Cena zależy od wielkości firmy, jej majątku i celu wyceny. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy wartość firmy to suma wartości jej majątku?",
        answer:
          "Nie zawsze. Firma, która przynosi stabilne zyski, może być warta więcej niż jej maszyny i nieruchomości. Firma bez zysków bywa warta mniej. Dlatego metodę dobieramy do sytuacji firmy i celu wyceny.",
      },
      {
        question: "Czy wyceniacie jednoosobową działalność gospodarczą?",
        answer:
          "Tak. Wyceniamy także jednoosobowe działalności gospodarcze, np. do podziału majątku albo przekazania firmy następcy.",
      },
      {
        question: "Czy można wycenić samą markę albo sklep internetowy?",
        answer:
          "Tak. Wartości niematerialne, takie jak znak towarowy, marka, patent, know-how, strona internetowa czy sklep internetowy, wyceniamy także osobno, bez reszty przedsiębiorstwa.",
      },
    ],
    related: [
      "wycena-do-podzialu-majatku",
      "wycena-nieruchomosci-komercyjnych",
      "wycena-maszyn-i-urzadzen",
    ],
  },
  "wycena-dla-urzedu": {
    title: "Opłata adiacencka i wywłaszczenie – Grójec | TOLEMA",
    description:
      "TOLEMA z Grójca sporządza operaty do opłaty adiacenckiej, renty planistycznej, odszkodowań za grunt pod drogę i aktualizacji opłaty za użytkowanie wieczyste.",
    keywords:
      "operat do opłaty adiacenckiej, opłata adiacencka wycena, renta planistyczna wycena, odszkodowanie za grunt pod drogę, odszkodowanie za wywłaszczenie, wycena gruntu pod drogę, aktualizacja opłaty rocznej użytkowanie wieczyste, operat szacunkowy dla urzędu",
    h1: "Wycena nieruchomości",
    h1Strong: "dla urzędu",
    lead: "Sporządzamy operaty szacunkowe do opłaty adiacenckiej, renty planistycznej, odszkodowań za grunt przejęty pod drogę i wywłaszczenie oraz do aktualizacji opłaty za użytkowanie wieczyste. Pracujemy dla właścicieli nieruchomości, a także dla samorządów i instytucji publicznych.",
    serviceType: "Wycena nieruchomości w postępowaniach administracyjnych",
    sections: [
      {
        heading: "Kiedy potrzebna jest wycena",
        list: [
          "Opłata adiacencka po budowie drogi, wodociągu albo kanalizacji",
          "Opłata adiacencka po podziale nieruchomości albo scaleniu i podziale",
          "Renta planistyczna przy sprzedaży po zmianie planu miejscowego",
          "Odszkodowanie, gdy plan miejscowy obniżył wartość nieruchomości",
          "Odszkodowanie za grunt przejęty pod drogę publiczną albo wywłaszczony",
          "Odszkodowanie za działki wydzielone pod drogi przy podziale nieruchomości",
          "Aktualizacja opłaty rocznej za użytkowanie wieczyste",
        ],
      },
      {
        heading: "Opłata adiacencka",
        paragraphs: [
          "Gmina może pobrać opłatę adiacencką, gdy wartość nieruchomości wzrosła po wybudowaniu infrastruktury z udziałem środków publicznych albo po podziale nieruchomości. Wysokość opłaty zależy od różnicy wartości przed zmianą i po niej, którą określa operat szacunkowy, oraz od stawki procentowej z uchwały rady gminy.",
          "Jeśli wzrost wartości z operatu gminy wydaje się zawyżony, właściciel może przedstawić własny operat i odwołać się od decyzji do samorządowego kolegium odwoławczego.",
        ],
      },
      {
        heading: "Renta planistyczna i zmiana planu",
        paragraphs: [
          "Gdy po uchwaleniu albo zmianie planu miejscowego wartość nieruchomości wzrosła, a właściciel ją sprzeda, gmina może pobrać jednorazową opłatę, czyli rentę planistyczną. Gdy plan obniżył wartość, właściciel może w określonych przypadkach żądać odszkodowania. W obu sytuacjach podstawą jest różnica wartości określona w operacie szacunkowym.",
        ],
      },
      {
        heading: "Wywłaszczenie i grunt pod drogę",
        paragraphs: [
          "Gdy nieruchomość albo jej część przechodzi na własność Skarbu Państwa albo samorządu, np. pod drogę publiczną, właścicielowi przysługuje odszkodowanie. Organ ustala je na podstawie operatu szacunkowego.",
          "Właściciel może zlecić własny operat, żeby sprawdzić, czy proponowana kwota odpowiada wartości gruntu, i przedstawić go w postępowaniu albo w odwołaniu.",
        ],
      },
      {
        heading: "Opłata za użytkowanie wieczyste",
        paragraphs: [
          "Gdy urząd wypowiada dotychczasową opłatę roczną i proponuje nową, wyższą, opiera się na operacie szacunkowym. Użytkownik wieczysty może ją zakwestionować wnioskiem do samorządowego kolegium odwoławczego. Własny operat pomaga wykazać, że nowa opłata jest za wysoka.",
        ],
      },
      {
        heading: "Jakie dokumenty przygotować",
        paragraphs: ["Do wyceny przydadzą się:"],
        list: [
          "Decyzja albo pismo z urzędu, które dotyczy nieruchomości",
          "Operat sporządzony na zlecenie urzędu, jeśli go masz",
          "Numer księgi wieczystej",
          "Wypis i wyrys z ewidencji gruntów",
          "Wypis z miejscowego planu, a przy zmianie planu także z poprzedniego",
        ],
      },
      {
        heading: "Ile kosztuje wycena dla urzędu",
        paragraphs: [
          "Cena zależy od rodzaju sprawy, liczby działek i dokumentów, które są dostępne. Dokładną cenę podajemy bezpłatnie po krótkiej rozmowie.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy mogę nie zgodzić się z operatem sporządzonym dla urzędu?",
        answer:
          "Tak. Operat jest dowodem w postępowaniu, ale strona może zgłaszać do niego uwagi, przedstawić własny operat i odwołać się od decyzji.",
      },
      {
        question: "Od czego zależy wysokość opłaty adiacenckiej?",
        answer:
          "Od wzrostu wartości nieruchomości, który określa operat szacunkowy, i od stawki procentowej ustalonej przez radę gminy w uchwale.",
      },
      {
        question: "Czy sporządzacie operaty także dla gmin i urzędów?",
        answer:
          "Tak. Sporządzamy operaty zarówno dla właścicieli nieruchomości, jak i dla samorządów i instytucji publicznych.",
      },
    ],
    related: ["wycena-dzialki", "sluzebnosc-przesylu", "wycena-nieruchomosci-komercyjnych"],
  },
};
