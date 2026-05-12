"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";

const slides = [
  // {
  //   image: "/herocfc.png",
  //   title: "Votre tranquillité,",
  //   highlight: "notre priorité.",
  //   desc: "HK SYNDIC assure une gestion professionnelle et transparente de votre copropriété à Casablanca.",
  // },
  // {
  //   image: "/herocf.jpeg",
  //   title: "Gestion moderne",
  //   highlight: "et transparente.",
  //   desc: "Nous sommes disponibles et à l'écoute de vos besoins, prêts à fournir des solutions sur mesure.",
  // },
  {
    image:"/cfc3.png",
    title: "Votre partenaire",
    highlight: "de confiance.",
    desc: "Spécialistes en gestion de copropriété à Casablanca, nous vous accompagnons avec rigueur et performance.",
  },  {
    image:"/cfc2.png",
    title: "Votre partenaire",
    highlight: "de confiance.",
    desc: "Spécialistes en gestion de copropriété à Casablanca, nous vous accompagnons avec rigueur et performance.",
  },  {
    image: "/cfc.png",
    title: "Votre partenaire",
    highlight: "de confiance.",
    desc: "Spécialistes en gestion de copropriété à Casablanca, nous vous accompagnons avec rigueur et performance.",
  }
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = () => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 80px)" }}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 10 : 0 }}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-r from-slate-900/45 via-slate-900/20 to-transparent" />
        </div>
      ))}

      {/* Content overlay */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
              {slides[current].title}
              <br />
              <span className="text-blue-400">{slides[current].highlight}</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-white leading-relaxed drop-shadow-[0_1px_4px_rgba(0,0,0,0.5)]">
              {slides[current].desc}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition duration-300"
              >
                Contactez Nous
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center bg-slate-500 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-slate-700 transition duration-300"
              >
                Nos services &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Prev arrow */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition"
        aria-label="Précédent"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition"
        aria-label="Suivant"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-1 items-center">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="w-11 h-11 flex items-center justify-center"
            aria-label={`Slide ${i + 1}`}
          >
            <span className={`rounded-full transition-all duration-300 ${
              i === current ? "w-8 h-2.5 bg-white" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/75"
            }`} />
          </button>
        ))}
      </div>
    </section>
  );
}

