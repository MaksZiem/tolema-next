import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import ActionButton from "@/components/ui/ActionButton";
import { COMPANY } from "@/lib/site";

// Shown for every unknown URL. The static export turns it into out/404.html,
// which .htaccess serves with a 404 status (ErrorDocument 404 /404.html).
export const metadata: Metadata = {
  title: "Nie znaleziono strony | TOLEMA",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main>
      <section
        className="relative bg-white px-8 pt-40 pb-28 text-black md:px-16 md:pt-44 lg:px-24"
        data-navbar="dark"
      >
        <div className="mx-auto max-w-[860px]">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/60">
            Błąd 404
          </p>
          <h1 className="mt-4 text-4xl font-thin leading-[1.05] tracking-tight md:text-5xl">
            Nie znaleźliśmy <span className="font-semibold">tej strony</span>
          </h1>
          <p className="mt-6 max-w-[640px] text-base font-light leading-relaxed text-black/75">
            Strona pod tym adresem nie istnieje albo została przeniesiona. Zajrzyj do oferty
            albo napisz do nas - pomożemy znaleźć to, czego szukasz.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ActionButton href="/oferta" variant="reverse">
              Zobacz ofertę
            </ActionButton>
            <ActionButton href="/kontakt" variant="reverse">
              Kontakt
            </ActionButton>
          </div>

          <p className="mt-10 text-base font-light text-black/75">
            Wolisz zadzwonić?{" "}
            <a
              href={COMPANY.phoneHref}
              className="font-medium text-black underline decoration-[#D4B876] decoration-1 underline-offset-[6px]"
            >
              {COMPANY.phone}
            </a>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
