import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CompactCTA from "../components/CompactCTA";

export const metadata: Metadata = {
  title: "Services de gestion de copropriété à Casablanca",
  description:
    "HK SYNDIC propose une gestion complète de copropriété à Casablanca : administrative, financière, technique, contractuelle et globale. Découvrez nos 5 pôles de services.",
  keywords: [
    "syndic Casablanca",
    "gestion copropriété Casablanca",
    "services syndic Maroc",
    "gestion administrative copropriété",
    "gestion financière copropriété",
    "maintenance immeuble Casablanca",
    "syndic professionnel",
  ],
  alternates: { canonical: "https://hksyndic.ma/services" },
  openGraph: {
    url: "https://hksyndic.ma/services",
    title: "Services de gestion de copropriété à Casablanca | HK SYNDIC",
    description:
      "Gestion administrative, financière, technique et juridique de votre copropriété à Casablanca par HK SYNDIC.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "Services HK SYNDIC – Syndic Casablanca" }],
  },
};

const services = [
  {
    number: "01",
    title: "Gestion administrative et juridique",
    desc: "Organisation et tenue des Assemblées Générales, rédaction des procès-verbaux, gestion des contentieux, suivi des sinistres et recouvrement des charges.",
    details: [
      "Organisation des AG ordinaires et extraordinaires",
      "Gestion des litiges et contentieux",
      "Suivi des sinistres et assurances",
      "Recouvrement des charges impayées",
      "Veille réglementaire et juridique",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    accent: "from-blue-500 to-blue-600",
    iconBg: "bg-blue-50 text-blue-600",
    dot: "bg-blue-400",
    bar: "from-blue-400 to-blue-600",
  },
  {
    number: "02",
    title: "Gestion financière et comptable",
    desc: "Élaboration du budget prévisionnel, tenue de la comptabilité, appels de fonds réguliers, suivi rigoureux des dépenses et reporting transparent.",
    details: [
      "Budget prévisionnel annuel",
      "Comptabilité générale de la copropriété",
      "Appels de fonds et quittancement",
      "Suivi et contrôle des dépenses",
      "Reporting financier mensuel",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    accent: "from-emerald-500 to-emerald-600",
    iconBg: "bg-emerald-50 text-emerald-600",
    dot: "bg-emerald-400",
    bar: "from-emerald-400 to-emerald-600",
  },
  {
    number: "03",
    title: "Sécurisation et suivi des contrats",
    desc: "Sélection rigoureuse des prestataires, négociation et suivi des contrats de maintenance, gestion des assurances et contrôle de la qualité des interventions.",
    details: [
      "Sélection et évaluation des prestataires",
      "Négociation des contrats de maintenance",
      "Gestion des polices d'assurance",
      "Contrôle qualité des interventions",
      "Mise en concurrence des fournisseurs",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    accent: "from-violet-500 to-violet-600",
    iconBg: "bg-violet-50 text-violet-600",
    dot: "bg-violet-400",
    bar: "from-violet-400 to-violet-600",
  },
  {
    number: "04",
    title: "Maintenance et contrôle technique",
    desc: "Planification et suivi de l'entretien des équipements communs, coordination des interventions terrain et contrôle des installations techniques.",
    details: [
      "Maintenance préventive et curative",
      "Contrôle des ascenseurs et équipements",
      "Suivi des installations électriques",
      "Sécurité incendie et systèmes de sécurité",
      "Coordination des interventions d'urgence",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    accent: "from-orange-500 to-orange-600",
    iconBg: "bg-orange-50 text-orange-500",
    dot: "bg-orange-400",
    bar: "from-orange-400 to-orange-600",
  },
  {
    number: "05",
    title: "Gestion globale de la copropriété",
    desc: "Pilotage complet de la résidence avec reporting régulier, communication fluide avec les copropriétaires et coordination de tous les prestataires.",
    details: [
      "Reporting mensuel et annuel",
      "Communication aux copropriétaires",
      "Gestion des réclamations",
      "Coordination de tous les intervenants",
      "Suivi global des indicateurs de performance",
    ],
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    accent: "from-cyan-500 to-cyan-600",
    iconBg: "bg-cyan-50 text-cyan-600",
    dot: "bg-cyan-400",
    bar: "from-cyan-400 to-cyan-600",
  },
];

export default function Services() {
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
            <span className="text-white">Services</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl hero-fade-2">
            Un accompagnement complet pour votre résidence
          </h1>
        </div>
      </div>

      {/* Services grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((s) => (
              <div
                key={s.number}
                className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                {/* Colored top bar */}
                <div className={`h-1 w-full bg-linear-to-r ${s.bar}`} />

                <div className="p-8 flex flex-col flex-1">
                  {/* Icon + number row */}
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${s.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                      {s.icon}
                    </div>
                    <span className="text-7xl font-black text-gray-100 leading-none select-none -mt-2">
                      {s.number}
                    </span>
                  </div>

                  {/* Title + desc */}
                  <h2 className="text-[17px] font-bold text-slate-800 leading-snug mb-3">{s.title}</h2>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{s.desc}</p>

                  {/* Divider */}
                  <div className="border-t border-gray-100 mb-5" />

                  {/* Details */}
                  <ul className="space-y-2.5 mt-auto">
                    {s.details.map((d) => (
                      <li key={d} className="flex items-start gap-3">
                        <span className={`w-2 h-2 rounded-full ${s.dot} mt-1.5 shrink-0`} />
                        <span className="text-sm text-slate-600">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CompactCTA />

    </div>
  );
}
