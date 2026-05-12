import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CompactCTA from "../components/CompactCTA";

export const metadata: Metadata = {
  title: "Nos Moyens – Équipe & Outils de gestion",
  description:
    "HK SYNDIC mobilise une équipe de 10 collaborateurs et des outils digitaux modernes (SAGE, espace en ligne, reporting mensuel) pour une gestion de copropriété performante à Casablanca.",
  keywords: [
    "syndic Casablanca",
    "équipe syndic Maroc",
    "outils gestion copropriété",
    "syndic digital Casablanca",
    "gestion immobilière Maroc",
    "syndic professionnel transparent",
  ],
  alternates: { canonical: "https://hksyndic.ma/moyens" },
  openGraph: {
    url: "https://hksyndic.ma/moyens",
    title: "Moyens HK SYNDIC – Équipe & Outils de gestion à Casablanca",
    description:
      "Découvrez l'équipe et les outils digitaux d'HK SYNDIC pour une gestion de copropriété efficace et transparente à Casablanca.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "Moyens HK SYNDIC – Syndic Casablanca" }],
  },
};

const team = [
  {
    role: "Direction & Pilotage",
    count: "2",
    color: "bg-blue-600",
    desc: "Cadres expérimentés assurant le pilotage stratégique, la relation client et la supervision de toutes les opérations.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    role: "Agents terrain",
    count: "8",
    color: "bg-emerald-600",
    desc: "Agents dédiés au suivi opérationnel des résidences, interventions rapides et contrôles réguliers sur site.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    role: "Support administratif",
    count: "2",
    color: "bg-violet-600",
    desc: "Équipe dédiée à la gestion administrative, juridique et à la communication avec les copropriétaires.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const tools = [
  {
    title: "Espace copropriétaire en ligne",
    desc: "Accès 24h/24 et 7j/7 à votre espace personnel : documents, charges, demandes d'intervention et historique.",
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    badge: "Digital",
  },
  {
    title: "Logiciel SAGE Comptabilité",
    desc: "Comptabilité rigoureuse et normée, garantissant fiabilité et traçabilité complète de chaque opération financière.",
    icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z",
    badge: "Finance",
  },
  {
    title: "Reporting mensuel",
    desc: "Tableau de bord personnalisé livré chaque mois : indicateurs clés, dépenses, état des équipements et suivi des charges.",
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    badge: "Reporting",
  },
  {
    title: "Communication multicanale",
    desc: "Email, WhatsApp et notifications pour une communication fluide, rapide et traçable avec chaque résident.",
    icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    badge: "Communication",
  },
  {
    title: "Suivi des interventions",
    desc: "Système de suivi pour chaque demande de maintenance ou d'intervention avec retour d'information en temps réel.",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
    badge: "Opérationnel",
  },
  {
    title: "Archivage numérique sécurisé",
    desc: "PV d'AG, contrats et factures archivés numériquement, accessibles et sécurisés à tout moment.",
    icon: "M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4",
    badge: "Sécurité",
  },
];

const commitments = [
  "Formations régulières de notre équipe terrain",
  "Mise à jour continue de nos outils digitaux",
  "Audits internes de qualité trimestriels",
  "Disponibilité 24h/24 pour les urgences",
];

export default function Moyens() {
  return (
    <div>

      {/* Hero */}
      <div className="relative overflow-hidden flex items-center text-white">
        <Image src="/cfc.png" alt="" aria-hidden={true} fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/65 via-slate-800/52 to-blue-900/45" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 w-full">
          <div className="flex items-center gap-2 text-blue-200 text-xs mb-3 hero-fade-1">
            <Link href="/" className="hover:text-white transition">Accueil</Link>
            <span className="text-blue-400">/</span>
            <span className="text-white">Moyens</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl hero-fade-2">
            Des moyens à la hauteur de vos attentes
          </h1>
        </div>
      </div>

      {/* Équipe */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">L&apos;équipe</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Notre équipe</h2>
              <p className="mt-2 text-slate-500 max-w-md">
                10 collaborateurs engagés pour la qualité de votre gestion
              </p>
            </div>
            {/* Inline total stat */}
            <div className="flex items-center gap-3 bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 shrink-0">
              <span className="text-5xl font-black text-slate-800">10</span>
              <div className="text-sm text-slate-500 leading-tight">
                collaborateurs<br />au total
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.role} className="relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <div className={`h-1 w-full ${t.color}`} />
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-5">
                    <div className={`w-13 h-13 w-14 h-14 rounded-2xl ${t.color} text-white flex items-center justify-center shrink-0`}>
                      {t.icon}
                    </div>
                    <span className="text-5xl font-black text-gray-100 leading-none select-none">{t.count}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{t.role}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Outils digitaux */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Notre infrastructure</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Outils &amp; technologies</h2>
            <p className="mt-2 text-slate-500 max-w-xl">
              Des solutions modernes pour une gestion efficace et transparente de votre copropriété
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {tools.map((t) => (
              <div key={t.title} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex gap-5">
                <div className="w-12 h-12 rounded-xl bg-slate-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-slate-800 group-hover:text-white transition-colors duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={t.icon} />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <h3 className="font-bold text-slate-800 text-sm leading-snug">{t.title}</h3>
                  </div>
                  <span className="inline-block text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full mb-2">{t.badge}</span>
                  <p className="text-slate-500 text-xs leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement qualité */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div className="relative">
              <div className="absolute -top-5 -left-5 w-full h-full rounded-2xl border-2 border-blue-100" />
              <div className="absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl bg-blue-50" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-105">
                <Image
                  src="/moyens.png"
                  alt="Équipe HK SYNDIC en action"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 to-transparent" />
              </div>
            </div>

            <div className="space-y-6">
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Notre engagement</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                La qualité au cœur de chaque action
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Chez HK SYNDIC, chaque moyen mis en œuvre — humain ou technologique — vise un seul objectif : vous offrir une gestion de copropriété sans faille, disponible et transparente.
              </p>
              <ul className="space-y-4">
                {commitments.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold px-7 py-3 rounded-xl transition shadow-sm"
                >
                  Demander un devis
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CompactCTA />

    </div>
  );
}
