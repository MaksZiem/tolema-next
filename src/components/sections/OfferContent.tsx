"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";
import ActionButton from "@/components/ui/ActionButton";
import { noOrphans } from "@/lib/typography";
import SectionArrow from "@/components/navigation/SectionArrow";

// ── Data ──────────────────────────────────────────────────────────────

const services = [
  {
    id: "nieruchomosci",
    dark: false,
    eyebrow: "Nieruchomości",
    title: "Wycena",
    titleStrong: "nieruchomości",
    description:
      "Sporządzamy operaty szacunkowe dla wszystkich rodzajów nieruchomości - gruntów, budynków, lokali i ograniczonych praw rzeczowych. Wyceny realizujemy zgodnie z obowiązującymi przepisami prawa i standardami zawodowymi rzeczoznawców majątkowych.",
    useCases: [
      "Sprzedaż, zakup i zamiana nieruchomości",
      "Zabezpieczenie wierzytelności bankowych",
      "Postępowania sądowe i egzekucyjne",
      "Aktualizacja opłat rocznych i podatków",
    ],
    tags: [
      "Wycena gruntu",
      "Wycena domu",
      "Wycena działki",
      "Wycena mieszkania",
      "Wycena budynku",
      "Lokal mieszkalny",
      "Lokal użytkowy",
      "Lokal spółdzielczy",
      "Nieruchomości komercyjne",
      "Nieruchomości przemysłowe",
      "Nieruchomości magazynowe",
      "Nieruchomości biurowe",
      "Nieruchomości rolne",
      "Budynki mieszkalne",
      "Kamienice",
      "Osiedla wielorodzinne",
      "Ograniczone prawa rzeczowe",
      "Wycena służebności",
      "Wycena dzierżawy",
      "Prawo użytkowania wieczystego",
      "Prawo dożywocia",
      "Droga konieczna",
      "Przejazd i przechód",
      "Bezumowne korzystanie z nieruchomości",
      "Aktualizacja opłaty rocznej",
      "Wycena czynszu",
    ],
  },
  {
    id: "maszyny",
    dark: true,
    eyebrow: "Maszyny i środki techniczne",
    title: "Wycena maszyn",
    titleStrong: "i urządzeń",
    description:
      "Posiadamy uprawnienia do szacowania ruchomości, maszyn, urządzeń i środków technicznych wszelkich branż i typów. Wyceny obejmują zarówno pojedyncze urządzenia, jak i całe parki maszynowe oraz ciągi technologiczne.",
    useCases: [
      "Sprzedaż, zakup i likwidacja majątku",
      "Ubezpieczenie maszyn i urządzeń",
      "Postępowania sądowe i egzekucyjne",
      "Inwentaryzacja środków trwałych",
    ],
    tags: [
      "Maszyny budowlane",
      "Maszyny drogowe",
      "Maszyny rolnicze",
      "Maszyny leśne",
      "Maszyny przemysłowe",
      "Ciągniki",
      "Koparki",
      "Koparko-ładowarki",
      "Ładowarki",
      "Wózki widłowe i podnośniki",
      "Samochody specjalistyczne",
      "Pojazdy nietypowe",
      "Naczepy, przyczepy i cysterny",
      "Tabor kolejowy",
      "Lokomotywy i wagony",
      "Linie technologiczne",
      "Ciągi technologiczne",
      "Megaukłady techniczne",
      "Maszyny przemysłu drzewnego",
      "Środki trwałe",
      "Środki niskocenne",
      "Urządzenia miernicze i pomiarowe",
    ],
  },
  {
    id: "ruchomosci",
    dark: false,
    eyebrow: "Wyposażenie i ruchomości",
    title: "Wycena",
    titleStrong: "wyposażenia",
    description:
      "Wyceniamy wyposażenie domów, gabinetów specjalistycznych, obiektów sportowych i warsztatów. Przeprowadzamy również kompleksowe inwentaryzacje majątku ruchomego na potrzeby prawne, ubezpieczeniowe i transakcyjne.",
    useCases: [
      "Podział majątku i postępowania spadkowe",
      "Ubezpieczenie wyposażenia",
      "Odszkodowania za uszkodzenie mienia",
      "Inwentaryzacja i wycena zbiorów",
    ],
    tags: [
      "Sprzęt RTV i AGD",
      "Sprzęt komputerowy",
      "Wyposażenie mieszkania",
      "Wyposażenie warsztatu",
      "Wyposażenie parku maszynowego",
      "Sprzęt medyczny",
      "Sprzęt stomatologiczny",
      "Gabinet weterynaryjny",
      "Wyposażenie szpitala",
      "Wyposażenie przychodni",
      "Salon kosmetyczny",
      "Sprzęt fitness i siłownia",
      "Urządzenia myjni",
      "Stany magazynowe",
      "Jachty i sprzęt wodny",
      "Wyposażenie lotniska",
      "Inwentaryzacje",
    ],
  },
  {
    id: "biznes",
    dark: true,
    eyebrow: "Biznes i aktywa niematerialne",
    title: "Wycena",
    titleStrong: "przedsiębiorstwa",
    description:
      "Przygotowujemy wyceny przedsiębiorstw, spółek i aktywów niematerialnych na potrzeby transakcji, postępowań sądowych oraz rozliczeń podatkowych. Stosujemy podejścia dochodowe, majątkowe i porównawcze.",
    useCases: [
      "Transakcje M&A i sukcesja biznesu",
      "Spory wspólnicze i podziały majątku",
      "Rozliczenia podatkowe i apportowe",
      "Restrukturyzacja i likwidacja spółek",
    ],
    tags: [
      "Wycena przedsiębiorstwa",
      "Zorganizowana część przedsiębiorstwa",
      "Wycena spółki",
      "Wycena akcji",
      "Wycena udziałów",
      "Działalność gospodarcza",
      "Znak towarowy i marka",
      "Know-how",
      "Wycena patentów",
      "Aktywa niematerialne",
      "Instrumenty finansowe",
      "Opłacalność inwestycji",
      "Wycena do likwidacji",
      "Strona internetowa i domena",
      "Sklep internetowy",
      "Rozliczenie ze wspólnikiem",
    ],
  },
  {
    id: "kosztorysy",
    dark: false,
    eyebrow: "Kosztorysy i szkody",
    title: "Kosztorysy",
    titleStrong: "i szacowanie szkód",
    description:
      "Sporządzamy rzetelne kosztorysy i szacunki szkód dla celów odszkodowawczych, ubezpieczeniowych i negocjacyjnych. Dysponujemy doświadczeniem w sprawach sądowych dotyczących błędów wykonawczych i zalań.",
    useCases: [
      "Roszczenia odszkodowawcze i ubezpieczeniowe",
      "Spory z wykonawcami budowlanymi",
      "Szkody zalaniowe i pożarowe",
      "Wyceny dla sądu i komornika",
    ],
    tags: [
      "Dla celów odszkodowania",
      "Szacowanie strat",
      "Szkody powykonawcze",
      "Nienależyte wykonanie prac",
      "Kosztorys ubezpieczeniowy",
      "Kosztorys po zalaniu",
      "Zniszczenie i uszkodzenie mienia",
      "Kosztorys dla banku",
      "Negocjacje z wykonawcą",
      "Kosztorys powykonawczy",
      "Wycena szkód drzewostanu",
      "Utracone korzyści",
      "Poszczególne prace budowlane",
    ],
  },
  {
    id: "specyficzne",
    dark: true,
    eyebrow: "Nieruchomości specyficzne",
    title: "Wycena obiektów",
    titleStrong: "specjalistycznych",
    description:
      "Wyceniamy nieruchomości wymagające szczególnej wiedzy branżowej i znajomości specyficznych rynków. Obejmuje to obiekty hotelarskie, sportowe, sakralne, infrastrukturalne i zabytkowe.",
    useCases: [
      "Transakcje inwestycyjne i deweloperskie",
      "Wyceny dla samorządów i instytucji publicznych",
      "Zabezpieczenie kredytów specjalistycznych",
      "Postępowania sądowe i administracyjne",
    ],
    tags: [
      "Hotele i pensjonaty",
      "Restauracje",
      "Dwory i wille",
      "Budynki fabryczne",
      "Zabytki przemysłowe",
      "Baseny i obiekty sportowe",
      "Pola golfowe",
      "Stoki narciarskie",
      "Korty tenisowe i boiska",
      "Obiekty publiczne",
      "Szpitale",
      "Lotniska",
      "Mosty, drogi i wiadukty",
      "Zabytki",
      "Parki rekreacyjne",
      "Stacje benzynowe (CNG/LNG/LPG)",
      "Świątynie i obiekty kultu religijnego",
      "Dworce kolejowe",
      "Obiekty wojskowe",
      "Sady i uprawy",
    ],
  },
];

// ── TagLabel - etykieta z „Zakresu usług”; gdy ma podstronę, jest linkiem (seo.md, 3.2) ──

function TagLabel({ tag, href }: { tag: string; href?: string }) {
  if (!href) return <>{noOrphans(tag)}</>;
  return (
    <Link
      href={href}
      className="underline decoration-[#D4B876] decoration-1 underline-offset-4 transition-colors duration-300 hover:text-[#D4B876]"
    >
      {noOrphans(tag)}
    </Link>
  );
}

// ── ServiceSection ────────────────────────────────────────────────────

function ServiceSection({
  id,
  dark,
  reverse,
  title,
  titleStrong,
  description,
  useCases,
  tags,
  tagLinks,
}: {
  id: string;
  dark: boolean;
  reverse?: boolean;
  eyebrow?: string;
  title: string;
  titleStrong: string;
  description: string;
  useCases: string[];
  tags: string[];
  tagLinks: Record<string, string>;
}) {
  const [tagsExpanded, setTagsExpanded] = useState(false);
  const TAGS_MOBILE_LIMIT = 8;
  const hiddenTagsCount = Math.max(0, tags.length - TAGS_MOBILE_LIMIT);

  const tagClass = dark
    ? "border-white/15 text-white/75"
    : "border-black/15 text-black/70";

  const borderRule = dark ? "border-white/10" : "border-black/10";
  const dir = reverse ? -1 : 1;

  return (
    <section
      id={id}
      data-navbar={dark ? "light" : "dark"}
      className={`relative overflow-hidden py-32 px-8 md:px-16 lg:px-24 ${
        dark ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <div className="relative z-10 mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        {/* ── Description ───────────────────────────────────── */}
        <div className={`flex flex-col ${reverse ? "lg:order-2" : "lg:order-1"}`}>
          {/* Title */}
          <motion.h2
            className="text-4xl max-md:text-[clamp(1.5rem,9.5vw,2.25rem)] max-md:text-balance md:text-5xl lg:text-6xl font-thin leading-[1.05] tracking-tight"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.07 }}
            viewport={{ once: true }}
          >
            {noOrphans(title)}{" "}
            <span className="font-semibold">{noOrphans(titleStrong)}</span>
          </motion.h2>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, x: -20 * dir }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <p
              className={`text-lg font-light leading-relaxed ${
                dark ? "text-white/65" : "text-black/65"
              }`}
            >
              {noOrphans(description)}
            </p>
          </motion.div>

          {/* Use cases list */}
          <motion.ul
            className={`mt-10 border-t pt-8 space-y-4 ${borderRule}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
          >
            {useCases.map((uc, i) => (
              <motion.li
                key={uc}
                className={`flex items-start gap-4 text-base font-light ${
                  dark ? "text-white/70" : "text-black/70"
                }`}
                initial={{ opacity: 0, x: -10 * dir }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                viewport={{ once: true }}
              >
                <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-[#D4B876]" />
                <span>{noOrphans(uc)}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── Tags ─────────────────────────────────────────── */}
        <div className={`flex flex-col ${reverse ? "lg:order-1" : "lg:order-2"}`}>
          {/* Tags label */}
          <h3 className="mb-6 text-2xl font-semibold tracking-tight lg:mt-3">
            Zakres usług
          </h3>

          {/* Tag pills */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <ul className="md:grid md:grid-cols-2 md:gap-x-10">
              {tags.slice(0, TAGS_MOBILE_LIMIT).map((tag) => (
                <li key={tag} className={`border-t py-2.5 text-sm font-light ${tagClass}`}>
                  <TagLabel tag={tag} href={tagLinks[tag]} />
                </li>
              ))}
            </ul>
            {hiddenTagsCount > 0 && (
              <motion.div
                id={`${id}-zakres`}
                initial={false}
                animate={{
                  height: tagsExpanded ? "auto" : 0,
                  opacity: tagsExpanded ? 1 : 0,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden md:h-auto! md:opacity-100!"
              >
                <ul className="md:grid md:grid-cols-2 md:gap-x-10">
                  {tags.slice(TAGS_MOBILE_LIMIT).map((tag) => (
                    <li key={tag} className={`border-t py-2.5 text-sm font-light ${tagClass}`}>
                      <TagLabel tag={tag} href={tagLinks[tag]} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>

          {/* Mobile-only show more/less toggle - tags stay in the DOM for SEO, this only affects visibility below md */}
          {hiddenTagsCount > 0 && (
            <button
              type="button"
              onClick={() => setTagsExpanded((v) => !v)}
              aria-expanded={tagsExpanded}
              aria-controls={`${id}-zakres`}
              className={`mt-5 flex items-center gap-2.5 self-start text-xs font-light uppercase tracking-[0.28em] transition-colors duration-300 md:hidden cursor-pointer ${
                dark
                  ? "text-white/40 hover:text-[#D4B876]"
                  : "text-black/40 hover:text-[#D4B876]"
              }`}
            >
              {tagsExpanded ? "Pokaż mniej" : `Pokaż więcej +${hiddenTagsCount}`}
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`shrink-0 transition-transform duration-300 ${
                  tagsExpanded ? "rotate-180" : ""
                }`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// ── OfferContent ──────────────────────────────────────────────────────

export default function OfferContent({
  tagLinks = {},
}: {
  tagLinks?: Record<string, string>;
}) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  // City image drifts up slower than scroll → parallax
  const cityY = useTransform(heroProgress, [0, 1], ["0%", "20%"]);

  return (
    <main>
      {/* ── Hero - bez wideo, split: tekst lewej / miasto prawej ─ */}
      <section
        ref={heroRef}
        className="relative h-screen w-full overflow-hidden bg-black text-white max-md:flex max-md:h-auto max-md:min-h-[100svh] max-md:flex-col"
        data-navbar="light"
      >
        {/* City image - right 60%, parallax */}
        <motion.div
          style={{ y: cityY }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden
        >
          <div className="absolute right-0 top-0 h-[115%] w-[62%]">
            <Image
              src="/city.webp"
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="62vw"
              className="object-cover grayscale opacity-45"
            />
          </div>
        </motion.div>

        {/* Left-to-right gradient: solid black fades into transparent */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-black from-35% via-black/75 to-transparent"
        />
        {/* Top vignette for readability */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/50"
        />

        {/* Text - left-aligned, different od strony głównej */}
        <div className="relative z-10 flex flex-col justify-center h-full px-8 md:px-20 max-w-3xl max-md:h-auto max-md:flex-1 max-md:pt-24 max-md:pb-10">
          {/* Page h1 - display:contents keeps each animated line as its own
              flex item so the visual layout is unchanged. */}
          <h1 className="contents">
            {/* Line 1 */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.4 }}
            >
              <motion.div
                className="text-4xl sm:text-6xl md:text-7xl font-thin leading-tight"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
              >
                Wycena{" "}
              </motion.div>
            </motion.div>

            {/* Line 2 */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.55 }}
            >
              <motion.div
                className="text-4xl sm:text-6xl md:text-7xl font-semibold leading-tight"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.65 }}
              >
                nieruchomości,{" "}
              </motion.div>
            </motion.div>

            {/* Line 3 */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1, delay: 0.7 }}
            >
              <motion.div
                className="text-3xl sm:text-5xl md:text-6xl font-extralight leading-tight"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.8 }}
              >
                maszyn i&nbsp;przedsiębiorstw
              </motion.div>
            </motion.div>
          </h1>

          {/* Short lead */}
          <motion.p
            className="mt-8 text-lg font-light text-white/55 max-w-sm leading-relaxed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Nieruchomości, maszyny, przedsiębiorstwa, środki techniczne -
            każdy składnik majątku wyceniamy z precyzją.
          </motion.p>
        </div>

        {/* Bottom: info strip + navigation strip */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 z-10 max-md:relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
        >
          {/* Navigation strip - spójny breakpoint z paskiem info powyżej */}
          <nav
            className="border-t border-white/15 bg-black hidden min-[900px]:flex"
            aria-label="Skocz do sekcji"
          >
            {services.map(({ id, eyebrow }) => (
              <button
                key={id}
                onClick={() => {
                  const el = document.getElementById(id);
                  if (!el) return;
                  const top = el.getBoundingClientRect().top + window.scrollY - 70;
                  window.scrollTo({ top, behavior: "smooth" });
                }}
                className="flex-1 py-3.5 text-center text-xs font-light uppercase tracking-[0.28em] text-white/60 hover:text-[#D4B876] transition-colors duration-300 border-r border-white/10 last:border-r-0 cursor-pointer"
              >
                {eyebrow}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Mobile-only scroll arrow - na desktopie zastępuje ją pasek nawigacji powyżej. relative z-20, żeby wystawać ponad pełnowysokościowy blok tekstu (z-10) i łapać kliknięcia */}
        <div className="relative z-20 min-[900px]:hidden max-md:flex max-md:justify-center max-md:pb-8">
          <SectionArrow inline="mobile" label="Oferta" targetSection="nieruchomosci" />
        </div>
      </section>

      {/* ── Service sections ─────────────────────────────────── */}
      {services.map((svc, i) => (
        <ServiceSection key={svc.id} {...svc} reverse={i % 2 === 1} tagLinks={tagLinks} />
      ))}

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden bg-[#D4B876] py-28 px-8"
        data-navbar="dark"
      >
        <div className="relative z-10 mx-auto max-w-[860px] text-center">
          <motion.h2
            className="text-5xl font-thin text-black tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Masz pytania o{" "}
            <span className="font-semibold">wycenę?</span>
          </motion.h2>

          <motion.p
            className="mt-6 text-xl font-light text-black/65 leading-relaxed max-w-[540px] mx-auto"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Odpowiemy na wszystkie pytania i przygotujemy indywidualną wycenę
            dopasowaną do Twoich potrzeb.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <ActionButton href="/kontakt" variant="reverse" className="mt-10">
              Kontakt
            </ActionButton>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
