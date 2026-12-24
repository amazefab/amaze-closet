"use client";

import { useEffect, useState } from "react";

const SCENES = [
  {
    src: "/images/hero-bride-colonnade.jpg",
    alt: "Indian bride wearing a deep burgundy velvet bridal lehenga inside a heritage sandstone palace colonnade",
    anim: "animate-ken-burns",
  },
  {
    src: "/images/hero-bride-twilight.jpg",
    alt: "Regal Indian bride in ivory and champagne gold couture silk lehenga on a reflective marble balcony at twilight",
    anim: "animate-ken-burns-alt",
  },
];

export default function HeroScenes() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % SCENES.length), 7500);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      {SCENES.map((s, n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.src}
          src={s.src}
          alt={s.alt}
          fetchPriority={n === 0 ? "high" : "low"}
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[2200ms] ease-in-out ${
            n === i ? "opacity-100" : "opacity-0"
          } ${s.anim}`}
        />
      ))}
      <div className="absolute bottom-8 left-6 md:left-14 z-10 hidden sm:flex items-center gap-2">
        {SCENES.map((_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => setI(n)}
            aria-label={`View campaign scene ${n + 1}`}
            className="group min-h-[44px] flex items-center py-2 cursor-pointer"
          >
            <span
              className={`block h-px transition-all duration-700 ${
                n === i ? "w-10 bg-[#C6A36A]" : "w-5 bg-[#F6F0E8]/35 group-hover:bg-[#F6F0E8]/70"
              }`}
            ></span>
          </button>
        ))}
        <span className="ml-2 text-[0.58rem] uppercase tracking-[0.26em] text-[#F6F0E8]/60">Campaign Film 0{i + 1}</span>
      </div>
    </>
  );
}
