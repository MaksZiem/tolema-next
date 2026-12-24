"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

// Zdjęcia w public/ to zmniejszone kopie z image-originals/ (scripts/optimize-images.mjs).
const SLIDES = ["/slider1.webp", "/slider2.webp", "/slider4.webp"];
const INTERVAL_MS = 5000;
// Slajdy 2 i 3 trafiają na stronę dopiero po tym czasie, ale przed pierwszą zmianą
// slajdu. Dzięki temu przy wczytywaniu strony nie zabierają łącza skryptom. Od 1600 px
// slider znika zaraz po starcie, więc komputer w ogóle ich nie pobiera.
const REST_DELAY_MS = 2500;

export default function HeroMobileSlider() {
  const [index, setIndex] = useState(0);
  const [showRest, setShowRest] = useState(false);

  useEffect(() => {
    const restId = setTimeout(() => setShowRest(true), REST_DELAY_MS);
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => {
      clearTimeout(restId);
      clearInterval(id);
    };
  }, []);

  const slides = showRest ? SLIDES : SLIDES.slice(0, 1);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none select-none">
      <div className="absolute inset-0 grayscale brightness-[0.2]">
        {slides.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            // Pierwszy slajd pobiera się od razu, ale bez `preload` i `fetchPriority="high"`.
            // Na telefonie Lighthouse nie liczy tego tła jako LCP (liczy tekst), więc nie
            // powinno wyprzedzać skryptów. Na komputerze zamiast niego jest film.
            loading={i === 0 ? "eager" : "lazy"}
            sizes="100vw"
            className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${
              i === index ? "opacity-90" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gray-800/30" />
    </div>
  );
}
