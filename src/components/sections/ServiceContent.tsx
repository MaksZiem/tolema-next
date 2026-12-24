import Link from "next/link";
import Footer from "@/components/layout/Footer";
import ActionButton from "@/components/ui/ActionButton";
import { services, serviceHref, type ServiceSlug } from "@/data/services";
import { serviceTexts } from "@/data/serviceTexts";
import { COMPANY } from "@/lib/site";
import { noOrphans } from "@/lib/typography";

// Szablon podstrony usługi (seo.md, punkt 3.2). Komponent serwerowy: cała treść jest w HTML
// od razu, bez animacji, które ukrywają tekst do czasu przewinięcia.

const DRAFT_MARK = /(\[DO UZUPEŁNIENIA:[^\]]*\])/;

// Tekst z podświetlonymi miejscami do uzupełnienia, żeby było je widać na localhoście.
function Text({ children }: { children: string }) {
  const parts = noOrphans(children).split(DRAFT_MARK);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="bg-yellow-200 px-1 text-black">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}

// Fakty o firmie, które są już na stronie głównej (HomeContent.tsx i Hero.tsx).
const companyFacts = [
  "Na rynku od 2017 roku, ponad 230 ukończonych wycen",
  "Uprawnienia do szacowania nieruchomości nr 6031",
  "Uprawnienia do wycen dla potrzeb zabezpieczenia wierzytelności bankowych nr 418 i 10/2018",
  "Członkostwo w Warszawskim Stowarzyszeniu Rzeczoznawców Majątkowych",
  "Miejsce na liście rzeczoznawców rekomendowanych przez Związek Banków Polskich",
];

const sectionRow =
  "py-12 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12";
const sectionHeading = "text-2xl font-thin tracking-tight md:text-3xl";
const bodyText = "text-lg font-light leading-relaxed text-black/65";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-base font-light text-black/70">
          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4B876]" aria-hidden="true" />
          <span>
            <Text>{item}</Text>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ServiceContent({ slug }: { slug: ServiceSlug }) {
  const service = services.find((s) => s.slug === slug)!;
  const text = serviceTexts[slug];
  const related = services.filter((s) =>
    (text.related as readonly string[]).includes(s.slug)
  );

  return (
    <main>
      {/* ── Wstęp ───────────────────────────────────────────── */}
      <section
        className="bg-white px-8 pt-40 pb-16 text-black md:px-16 md:pt-38 lg:px-24"
        data-navbar="dark"
      >
        <div className="mx-auto max-w-[1000px]">
          <nav aria-label="Ścieżka nawigacji">
            <ol className="flex flex-wrap items-center gap-x-2 text-sm font-light text-black/65">
              <li>
                <Link href="/" className="transition-colors hover:text-black">
                  Strona główna
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li>
                <Link href="/oferta" className="transition-colors hover:text-black">
                  Oferta
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="text-black/80">
                {service.label}
              </li>
            </ol>
          </nav>

          <h1 className="mt-6 max-w-3xl text-4xl font-thin leading-[1.05] tracking-tight md:text-5xl">
            {noOrphans(text.h1)} <span className="font-semibold">{noOrphans(text.h1Strong)}</span>
          </h1>

          <p className={`mt-6 max-w-2xl ${bodyText}`}>
            <Text>{text.lead}</Text>
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton href={COMPANY.phoneHref} variant="black">
              Zadzwoń
            </ActionButton>
            <ActionButton href="/kontakt" variant="reverse">
              Zapytaj o wycenę
            </ActionButton>
          </div>
        </div>
      </section>

      {/* ── Treść ───────────────────────────────────────────── */}
      <section className="bg-white px-8 pb-24 text-black md:px-16 lg:px-24" data-navbar="dark">
        <div className="mx-auto max-w-[1000px] divide-y divide-black/10 border-y border-black/10">
          {text.sections.map((section) => (
            <div key={section.heading} className={sectionRow}>
              <h2 className={sectionHeading}>{noOrphans(section.heading)}</h2>
              <div className="mt-5 space-y-5 md:mt-1">
                {section.paragraphs?.map((p) => (
                  <p key={p} className={bodyText}>
                    <Text>{p}</Text>
                  </p>
                ))}
                {section.list && <Bullets items={section.list} />}
                {section.after?.map((p) => (
                  <p key={p} className={bodyText}>
                    <Text>{p}</Text>
                  </p>
                ))}
              </div>
            </div>
          ))}

          <div className={sectionRow}>
            <h2 className={sectionHeading}>Jak przebiega wycena</h2>
            <div className="mt-5 space-y-5 md:mt-1">
              <p className={bodyText}>
                <Text>
                  Każda wycena przebiega według tych samych etapów: ustalamy cel wyceny, zbieramy dokumenty, oglądamy nieruchomość, analizujemy rynek i sporządzamy operat szacunkowy.
                </Text>
              </p>
              <Link
                href="/jak-przebiega-wycena"
                className="inline-block text-lg font-light text-black underline decoration-[#D4B876] decoration-1 underline-offset-[6px] transition-colors hover:text-black/60"
              >
                Zobacz wszystkie etapy wyceny
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Dlaczego TOLEMA ─────────────────────────────────── */}
      <section className="bg-[#0d0d0d] px-8 py-24 text-white md:px-16 lg:px-24" data-navbar="light">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="text-3xl font-thin tracking-tight md:text-4xl">
            Dlaczego <span className="font-semibold">TOLEMA</span>
          </h2>
          <ul className="mt-10 grid md:grid-cols-2 md:gap-x-12">
            {companyFacts.map((fact) => (
              <li
                key={fact}
                className="flex items-start gap-3 border-t border-white/15 py-5 text-base font-light text-white/75"
              >
                <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#D4B876]" aria-hidden="true" />
                <span>{noOrphans(fact)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Pytania i odpowiedzi ────────────────────────────── */}
      <section className="bg-white px-8 py-24 text-black md:px-16 lg:px-24" data-navbar="dark">
        <div className="mx-auto max-w-[1000px]">
          <h2 className="text-3xl font-thin tracking-tight md:text-4xl">
            Pytania <span className="font-semibold">i odpowiedzi</span>
          </h2>
          <div className="mt-10 border-t border-black/10">
            {text.faq.map((item) => (
              <details key={item.question} className="group border-b border-black/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-normal md:text-xl">{noOrphans(item.question)}</h3>
                  <span
                    aria-hidden="true"
                    className="text-3xl font-thin leading-none text-[#D4B876] transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className={`max-w-3xl pb-6 ${bodyText}`}>
                  <Text>{item.answer}</Text>
                </p>
              </details>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-thin tracking-tight md:text-3xl">Powiązane usługi</h2>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={serviceHref(s.slug)}
                      className="text-lg font-light underline decoration-[#D4B876] decoration-1 underline-offset-[6px] transition-colors hover:text-black/60"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ── Kontakt ─────────────────────────────────────────── */}
      <section className="bg-[#D4B876] px-8 py-28" data-navbar="dark">
        <div className="mx-auto max-w-[860px] text-center">
          <h2 className="text-4xl font-thin tracking-tight text-black md:text-5xl">
            Potrzebujesz <span className="font-semibold">wyceny?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[540px] text-xl font-light leading-relaxed text-black/65">
            Zadzwoń lub napisz. Ustalimy cel wyceny, potrzebne dokumenty i termin oględzin.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <ActionButton href={COMPANY.phoneHref} variant="reverse">
              {COMPANY.phone}
            </ActionButton>
            <ActionButton href="/kontakt" variant="reverse">
              Kontakt
            </ActionButton>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
