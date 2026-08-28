import type { Metadata } from "next";
import Hero from "./components/Hero";
import Link from "next/link";
import Script from "next/script";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Syndic professionnel à Casablanca",
  description:
    "HK SYNDIC assure la gestion administrative, financière et technique de votre copropriété à Casablanca. Expertise reconnue, transparence totale. Devis gratuit.",
  keywords: [
    "syndic Casablanca",
    "syndic professionnel",
    "gestion copropriété Casablanca",
    "syndic Maroc",
    "gestion immobilière Casablanca",
    "HK SYNDIC",
  ],
  alternates: { canonical: "https://hksyndic.ma" },
  openGraph: {
    url: "https://hksyndic.ma",
    title: "HK SYNDIC – Syndic professionnel à Casablanca",
    description:
      "Gestion rigoureuse et transparente de votre copropriété à Casablanca. Expertise financière et juridique. Devis gratuit.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "HK SYNDIC – Syndic Casablanca" }],
  },
};

const highlights = [
  "Expertise financière et juridique reconnue",
  "Transparence totale dans la gestion",
  "Réactivité et proximité avec les copropriétaires",
  "Optimisation des charges et reporting mensuel",
];

const stats = [
  { value: "200+",   label: "Copropriétés gérées" },
  { value: "10+",    label: "Années d'expérience" },
  { value: "5 000+", label: "Copropriétaires accompagnés" },
  { value: "98%",    label: "Taux de satisfaction" },
];

const pillars = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Transparence totale",
    desc: "Chaque décision, chaque dépense est documentée et partagée avec les copropriétaires. Aucune zone d'ombre dans notre gestion de copropriété.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Réactivité garantie",
    desc: "Nos équipes interviennent rapidement à chaque demande pour préserver votre patrimoine immobilier à Casablanca.",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Performance & rigueur",
    desc: "Optimisation des charges, gestion financière rigoureuse et reporting régulier pour valoriser votre bien immobilier.",
  },
];

const faqs = [
  {
    q: "Qu'est-ce qu'un syndic de copropriété ?",
    a: "Un syndic de copropriété est le mandataire légal chargé d'administrer et de gérer les parties communes d'un immeuble en copropriété. Il gère les finances, entretient les équipements communs, organise les assemblées générales et représente le syndicat des copropriétaires.",
  },
  {
    q: "Quelles sont les missions principales d'un syndic professionnel ?",
    a: "Le syndic professionnel assure la gestion administrative (AG, procès-verbaux, contentieux), financière (budget, comptabilité, charges), technique (maintenance, prestataires) et juridique de la copropriété. HK SYNDIC couvre l'ensemble de ces missions à Casablanca.",
  },
  {
    q: "Pourquoi choisir HK SYNDIC comme syndic à Casablanca ?",
    a: "HK SYNDIC réunit deux expertises complémentaires : financière (ex-chef de Division Financière) et juridique (ex-professeur de droit, diplômé Paris Sorbonne). Cette double compétence garantit une gestion rigoureuse, transparente et conforme à la réglementation marocaine.",
  },
  {
    q: "Comment contacter HK SYNDIC pour un devis ?",
    a: "Vous pouvez contacter HK SYNDIC par téléphone au 06 19 46 00 32, par email à syndic1998@gmail.com, ou via le formulaire de contact sur notre site. Nous proposons un diagnostic gratuit et un devis personnalisé.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://hksyndic.ma/#business",
      name: "HK SYNDIC",
      description: "Syndic professionnel agréé à Casablanca, spécialisé dans la gestion administrative, financière et technique de copropriétés.",
      url: "https://hksyndic.ma",
      telephone: "+212619460032",
      email: "syndic1998@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "LOT FLORIDA CENTER PARK 1",
        addressLocality: "Casablanca",
        addressRegion: "Grand Casablanca",
        addressCountry: "MA",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      areaServed: { "@type": "City", name: "Casablanca" },
      priceRange: "$$",
      image: "https://hksyndic.ma/logoHK.png",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div>
        <Hero />

        {/* Qui sommes-nous */}
        <section className="py-24 bg-white" aria-label="Présentation de HK SYNDIC">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

              <div className="relative">
                <div className="absolute -top-5 -left-5 w-full h-full rounded-2xl border-2 border-blue-300/60" />
                <div className="absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl bg-slate-500/15" />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-120">
                  <Image
                    src="/aboutt.png"
                    alt="Immeuble résidentiel géré par HK SYNDIC, syndic professionnel à Casablanca"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 to-transparent" />
                </div>
              </div>

              <div className="space-y-6">
                <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">
                  Qui sommes-nous
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                  Gestion rigoureuse et transparente de votre copropriété
                </h2>
                <p className="text-slate-600 leading-relaxed text-base">
                  HK SYNDIC est un <strong>syndic professionnel à Casablanca</strong> qui accompagne les copropriétés avec une gestion rigoureuse, transparente et orientée performance. Notre expertise conjugue rigueur financière et maîtrise juridique pour valoriser votre patrimoine immobilier.
                </p>
                <ul className="space-y-4 pt-2" aria-label="Nos engagements">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-slate-700 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-800 text-white font-semibold px-7 py-3 rounded-xl transition shadow-sm"
                  >
                    En savoir plus
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services aperçu */}
        <section className="py-20 bg-white" aria-label="Nos services de gestion de copropriété">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Ce que nous faisons</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-4">
              Nos services de syndic à Casablanca
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto mb-12">
              De la gestion administrative aux interventions techniques, HK SYNDIC prend en charge l'intégralité de la vie de votre copropriété.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
              {[
                { label: "Gestion administrative & juridique", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
                { label: "Gestion financière & comptable",     icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" },
                { label: "Suivi et sécurisation des contrats", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
                { label: "Maintenance & contrôle technique",   icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" },
                { label: "Assemblées générales & copropriétaires", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
                { label: "Gestion globale de la copropriété",  icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-4 bg-slate-50 rounded-xl px-5 py-4 border border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-white text-blue-600 flex items-center justify-center shrink-0 shadow-sm border border-gray-100">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={s.icon} />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">{s.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/services" className="inline-flex items-center gap-2 border-2 border-slate-800 text-slate-800 font-semibold px-7 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition">
                Voir tous nos services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Chiffres clés + Piliers */}
        {/* <section className="py-20 bg-slate-50" aria-label="Chiffres clés et engagements">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

            <div className="bg-linear-to-r from-slate-800 to-slate-700 rounded-3xl px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl font-extrabold tracking-tight">{stat.value}</div>
                  <div className="mt-1.5 text-sm text-blue-100 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((card) => (
                <div key={card.title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 text-blue-600 flex items-center justify-center mb-6 group-hover:bg-slate-700 group-hover:text-white transition-colors duration-300" aria-hidden="true">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{card.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section> */}

        {/* Références aperçu */}
        <section className="py-20 bg-white" aria-label="Quelques références HK SYNDIC">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Ils nous font confiance</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-4">
                Nos références à Casablanca
              </h2>
              <p className="text-slate-500 max-w-xl mx-auto">
                Plus de 200 copropriétés gérées avec rigueur et transparence à Casablanca et environs.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: "Maarif Extension", lots: 141, img: "/references/maarif.webp" },
                { name: "Bourgogne",        lots: 80,  img: "/references/bourgone.png" },
                { name: "Mohammedia",       lots: 192, img: "/references/mohamadia.webp" },
              ].map((r) => (
                <div key={r.name} className="group relative h-56 rounded-2xl overflow-hidden shadow-sm">
                  <Image
                    src={r.img}
                    alt={`Copropriété ${r.name} gérée par HK SYNDIC`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-5">
                    <p className="text-white font-bold text-base">{r.name}</p>
                    <p className="text-blue-200 text-xs mt-0.5">{r.lots} lots</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link href="/references" className="inline-flex items-center gap-2 border-2 border-slate-800 text-slate-800 font-semibold px-7 py-3 rounded-xl hover:bg-slate-800 hover:text-white transition">
                Voir toutes nos références
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white" aria-label="Questions fréquentes sur le syndic">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

              <div className="lg:col-span-3">
                <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">FAQ</span>
                <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-8">Questions fréquentes</h2>

                <div className="space-y-3">
                  {faqs.map((faq, i) => (
                    <details
                      key={faq.q}
                      className="group bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden open:border-blue-200 open:shadow-md transition-all duration-200"
                    >
                      <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none select-none">
                        <div className="flex items-center gap-4">
                          <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-semibold text-slate-800 text-sm leading-snug">{faq.q}</h3>
                        </div>
                        <svg
                          className="w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 group-open:rotate-180"
                          fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-6 pb-6 pt-1">
                        <div className="pl-12 border-t border-gray-50 pt-4">
                          <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-2 lg:sticky lg:top-28">
                <div className="bg-slate-800 rounded-3xl p-8 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Vous avez d&apos;autres questions ?</h3>
                  <p className="text-blue-100 text-sm leading-relaxed mb-8">
                    Notre équipe est disponible du lundi au vendredi de 9h à 18h pour répondre à toutes vos questions sur la gestion de votre copropriété.
                  </p>

                  <div className="space-y-3 mb-8">
                    <a href="tel:0619460032" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition text-sm font-medium">
                      <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      06 19 46 00 32
                    </a>
                    <a href="mailto:syndic1998@gmail.com" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 transition text-sm font-medium">
                      <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      syndic1998@gmail.com
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    className="block text-center bg-white text-slate-800 font-bold px-6 py-3 rounded-xl hover:bg-blue-50 transition text-sm"
                  >
                    Envoyer un message
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>


      </div>
    </>
  );
}
