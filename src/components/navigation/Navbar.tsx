"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { COMPANY } from "@/lib/site";
import { services, serviceHref, type ServiceGroup } from "@/data/services";

const navLinks = [
  { href: "/", label: "Strona główna" },
  { href: "/oferta", label: "Oferta" },
  { href: "/jak-przebiega-wycena", label: "Jak przebiega wycena" },
  { href: "/kontakt", label: "Kontakt" },
];

// Podstrony usług w menu „Oferta ▾”, w kolejności z services.ts (seo.md, punkt 3.2, krok 6).
const groupOrder: ServiceGroup[] = ["Co wyceniamy", "W jakim celu"];
const serviceGroups = groupOrder.map((group) => ({
  group,
  items: services.filter((s) => s.group === group),
}));

const OFFER_HREF = "/oferta";

function Chevron({ open, className = "" }: { open: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`transition-transform duration-300 ${open ? "rotate-180" : ""} ${className}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [offerOpen, setOfferOpen] = useState(false);
  const [mobileOfferOpen, setMobileOfferOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const offerItemRef = useRef<HTMLLIElement>(null);
  const offerButtonRef = useRef<HTMLButtonElement>(null);
  // Mouse users already opened the list by hovering, so their click on the arrow must not close it.
  const offerPointerType = useRef("");

  // Route changed - whatever link was tapped, the menu has done its job.
  // Adjusted during render (not in an effect) to avoid an extra render pass.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setIsOpen(false);
    setOfferOpen(false);
    setMobileOfferOpen(false);
  }

  useEffect(() => {
    const docTop = (el: HTMLElement): number => {
      let top = 0;
      let node: HTMLElement | null = el;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return top;
    };

    const update = () => {
      // 72px ≈ navbar height - find what section sits just below the bar
      const threshold = window.scrollY + 72;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("[data-navbar]")
      );

      let active: "light" | "dark" = "light";
      for (const s of sections) {
        // offsetTop chain gives natural flow position, unaffected by sticky
        if (docTop(s) <= threshold) {
          active = (s.dataset.navbar as "light" | "dark") ?? "light";
        }
      }
      setTheme(active);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    // Sections can shift after mount (video/image loads, fonts, etc.),
    // which changes their offsetTop - recompute whenever the page height changes.
    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", update);
      resizeObserver.disconnect();
    };
  }, []);

  // Keep the page still while the mobile panel is open. Closing has no exit
  // animation (see panel below), so unlocking synchronously here can't race it.
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Desktop „Oferta ▾”: Escape closes it and returns focus to the toggle,
  // a click or tap anywhere outside the item closes it too.
  useEffect(() => {
    if (!offerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOfferOpen(false);
      offerButtonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!offerItemRef.current?.contains(e.target as Node)) setOfferOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [offerOpen]);

  const dark = isOpen || offerOpen;
  const color = dark ? "#ffffff" : theme === "light" ? "#ffffff" : "#000000";

  return (
    <nav
      className={`fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-3 transition-colors ${
        dark ? "bg-[#0d0d0d]" : theme === "light" ? "bg-white/10" : "backdrop-blur-sm bg-white/10"
      }`}
      style={{ transitionDuration: dark ? "250ms" : "0ms" }}
    >
      <Link href="/">
        <div
          className="whitespace-nowrap text-[clamp(1rem,4.6vw,1.5rem)] font-bold min-[900px]:text-xl xl:text-3xl"
          style={{ color, transition: dark ? "color 0.25s ease" : "color 0ms" }}
        >
          TOLEMA nieruchomości <span className="font-thin">sp. z o.o.</span>
        </div>
      </Link>

      <ul className="hidden items-center text-lg xl:text-xl min-[900px]:flex">
        {navLinks.map(({ href, label }) => {
          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          const underline = (
            <div
              className={`absolute bottom-0 h-0.5 origin-left ${
                href === OFFER_HREF ? "left-4 right-0" : "left-4 right-4"
              } ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
              style={{
                backgroundColor: color,
                transition: "scale 0.3s ease-out, background-color 0.35s ease",
              }}
            />
          );

          if (href !== OFFER_HREF) {
            return (
              <li
                key={href}
                className="group relative"
                style={{ color, transition: "color 0.35s ease" }}
              >
                <Link href={href} className="block px-4 py-2">
                  {label}
                  {underline}
                </Link>
              </li>
            );
          }

          // „Oferta ▾”: the link still leads to /oferta/, the arrow button opens the list.
          // The panel is always in the HTML (only hidden), so every page links to every
          // service page - this replaced the service list in the footer (seo.md, 3.2).
          // The <li> is not positioned, so the panel spans the whole width of the <nav>.
          return (
            <li
              key={href}
              ref={offerItemRef}
              className="group flex items-center"
              style={{ color, transition: "color 0.35s ease" }}
              // Hover only for a real mouse: a tap also fires "enter" right before the click,
              // which would open and then immediately close the list.
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setOfferOpen(true);
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") setOfferOpen(false);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOfferOpen(false);
              }}
            >
              <Link href={href} className="relative block py-2 pl-4">
                {label}
                {underline}
              </Link>
              <button
                ref={offerButtonRef}
                type="button"
                onPointerDown={(e) => {
                  offerPointerType.current = e.pointerType;
                }}
                onClick={() => {
                  const viaMouse = offerPointerType.current === "mouse";
                  offerPointerType.current = "";
                  if (viaMouse) setOfferOpen(true);
                  else setOfferOpen((v) => !v);
                }}
                aria-expanded={offerOpen}
                aria-controls="menu-oferta"
                aria-label={offerOpen ? "Zamknij listę usług" : "Pokaż listę usług"}
                className="py-2 pl-1 pr-4"
              >
                <Chevron open={offerOpen} className="h-5 w-5" />
              </button>

              <div
                id="menu-oferta"
                className={`absolute inset-x-0 top-full border-t border-white/10 bg-[#0d0d0d] text-white transition-opacity duration-200 before:absolute before:inset-x-0 before:bottom-full before:h-3 ${
                  offerOpen ? "visible opacity-100" : "pointer-events-none invisible opacity-0"
                }`}
              >
                <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-12 px-10 pt-10 pb-8">
                  {serviceGroups.map(({ group, items }) => (
                    <div key={group} className={items.length > 5 ? "col-span-2" : ""}>
                      <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4B876]">
                        {group}
                      </p>
                      {/* Columns read top to bottom, so a wrapped name doesn't open gaps in the other column. */}
                      <ul
                        className={`mt-5 text-base font-light xl:text-lg ${
                          items.length > 5 ? "columns-2 gap-x-10" : ""
                        }`}
                      >
                        {items.map((s) => {
                          const sHref = serviceHref(s.slug);
                          const current = pathname.replace(/\/$/, "") === sHref;
                          return (
                            <li key={s.slug} className="mb-3 break-inside-avoid">
                              <Link
                                href={sHref}
                                aria-current={current ? "page" : undefined}
                                className={`transition-colors duration-300 hover:text-[#D4B876] ${
                                  current ? "text-[#D4B876]" : "text-white/85"
                                }`}
                              >
                                {s.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}

                  <div className="col-span-3 mt-8 border-t border-white/10 pt-6">
                    <Link
                      href={OFFER_HREF}
                      className="group/all inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-[#D4B876]"
                    >
                      Cała oferta
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform duration-300 ease-out group-hover/all:translate-x-1">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <button
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Zamknij menu" : "Otwórz menu"}
        className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[6px] focus:outline-none min-[900px]:hidden"
      >
        <motion.span
          className="block h-[1.5px] w-6 rounded-full"
          style={{ backgroundColor: color }}
          animate={isOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: isOpen ? 0.3 : 0 }}
        />
        <motion.span
          className="block h-[1.5px] w-6 rounded-full"
          style={{ backgroundColor: color }}
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: isOpen ? 0.2 : 0 }}
        />
        <motion.span
          className="block h-[1.5px] w-6 rounded-full"
          style={{ backgroundColor: color }}
          animate={isOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }}
          transition={{ duration: isOpen ? 0.3 : 0 }}
        />
      </button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-0 top-0 z-40 flex flex-col bg-[#0d0d0d] min-[900px]:hidden"
        >
          {/* my-auto instead of justify-center: centred when short, scrollable from the top when the service list is open. */}
          <div className="mt-20 flex flex-1 flex-col overflow-y-auto px-8">
            <ul className="my-auto flex flex-col">
              {navLinks.map(({ href, label }, i) => {
                const isActive =
                  href === "/" ? pathname === "/" : pathname.startsWith(href);

                return (
                  <motion.li
                    key={href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.06 * i + 0.1 }}
                    className="border-b border-white/15"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <Link
                        href={href}
                        className="group block py-5"
                      >
                        <span
                          className={`text-4xl font-normal transition-colors duration-300 ${
                            isActive
                              ? "text-[#D4B876]"
                              : "text-white group-hover:text-[#D4B876]"
                          }`}
                        >
                          {label}
                        </span>
                      </Link>
                      {href === OFFER_HREF && (
                        <button
                          type="button"
                          onClick={() => setMobileOfferOpen((v) => !v)}
                          aria-expanded={mobileOfferOpen}
                          aria-controls="menu-oferta-mobile"
                          aria-label={mobileOfferOpen ? "Zamknij listę usług" : "Pokaż listę usług"}
                          className="-mr-2 p-2 text-white"
                        >
                          <Chevron open={mobileOfferOpen} className="h-8 w-8" />
                        </button>
                      )}
                    </div>

                    {href === OFFER_HREF && mobileOfferOpen && (
                      <div id="menu-oferta-mobile" className="space-y-6 pb-6">
                        {serviceGroups.map(({ group, items }) => (
                          <div key={group}>
                            <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#D4B876]">
                              {group}
                            </p>
                            <ul className="mt-3 space-y-2">
                              {items.map((s) => {
                                const sHref = serviceHref(s.slug);
                                const current = pathname.replace(/\/$/, "") === sHref;
                                return (
                                  <li key={s.slug}>
                                    <Link
                                      href={sHref}
                                      aria-current={current ? "page" : undefined}
                                      className={`block py-1 text-lg font-light transition-colors duration-300 hover:text-[#D4B876] ${
                                        current ? "text-[#D4B876]" : "text-white/85"
                                      }`}
                                    >
                                      {s.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-8 py-8 text-base font-normal text-white/80"
          >
            <span>TOLEMA nieruchomości</span>
            <a
              href={`mailto:${COMPANY.email}`}
              className="transition-colors duration-300 hover:text-[#D4B876]"
            >
              {COMPANY.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </nav>
  );
}
