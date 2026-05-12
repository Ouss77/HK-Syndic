import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CompactCTA from "../components/CompactCTA";

export const metadata: Metadata = {
  title: "À propos – Expertise financière & juridique",
  description:
    "Découvrez HK SYNDIC : une équipe de fondateurs alliant expertise financière et maîtrise juridique pour une gestion de copropriété transparente et rigoureuse à Casablanca.",
  keywords: [
    "syndic Casablanca",
    "syndic professionnel Maroc",
    "gestion copropriété Casablanca",
    "expertise syndic Maroc",
    "HK SYNDIC fondateurs",
    "droit copropriété Maroc",
  ],
  alternates: { canonical: "https://hksyndic.ma/about" },
  openGraph: {
    url: "https://hksyndic.ma/about",
    title: "À propos de HK SYNDIC – Expertise financière & juridique",
    description:
      "Fondé par un expert financier et un juriste diplômé de Paris-Sorbonne, HK SYNDIC offre une gestion de copropriété unique à Casablanca.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "HK SYNDIC – À propos" }],
  },
};

const stats = [
  { value: "200+",   label: "Copropriétés gérées" },
  { value: "10+",    label: "Années d'expérience" },
  { value: "5 000+", label: "Copropriétaires accompagnés" },
  { value: "98%",    label: "Taux de satisfaction" },
];

const founders = [
  {
    initials: "HK",
    role: "Expert financier",
    accent: "bg-blue-600",
    icon: (
      <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    bio: "Ex-chef de Division Financière et des Affaires Générales dans un établissement public. Fort d'une expertise reconnue en gestion budgétaire, financière et administrative.",
    tags: ["Finance", "Gestion budgétaire", "Secteur public"],
  },
  {
    initials: "HK",
    role: "Expert juridique",
    accent: "bg-slate-700",
    icon: (
      <svg className="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    bio: "Ex-professeur universitaire de droit, diplômé de l'Université Paris Sorbonne. Spécialiste reconnu du droit immobilier et de la copropriété au Maroc.",
    tags: ["Droit immobilier", "Université Paris Sorbonne", "Copropriété"],
  },
];

export default function About() {
  return (
    <div>

      {/* Hero */}
      <div className="relative overflow-hidden flex items-center text-white">
        <Image src="/heroo.png" alt="" aria-hidden={true} fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/65 via-slate-800/52 to-blue-900/45" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 w-full">
          <div className="flex items-center gap-2 text-blue-200 text-xs mb-3 hero-fade-1">
            <Link href="/" className="hover:text-white transition">Accueil</Link>
            <span className="text-blue-400">/</span>
            <span className="text-white">À propos</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl hero-fade-2">
            Une équipe dédiée à votre copropriété
          </h1>
        </div>
      </div>

      {/* Notre histoire */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div className="space-y-6">
              <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Notre histoire</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                Votre syndic de référence
              </h2>
              <p className="text-slate-600 leading-relaxed">
                HK SYNDIC a été fondé avec une ambition claire : offrir une gestion de copropriété à la hauteur des attentes des résidents modernes. Trop longtemps, les copropriétaires ont souffert d&apos;un manque de transparence et de réactivité.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Grâce à l&apos;alliance d&apos;une expertise financière solide et d&apos;une maîtrise juridique reconnue, nous avons bâti un cabinet qui place l&apos;humain et la performance au cœur de chaque mission.
              </p>

              {/* Stats — horizontal band */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100 mt-8 shadow-sm">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white px-4 py-5 text-center">
                    <div className="text-2xl font-extrabold text-blue-600">{s.value}</div>
                    <div className="text-[11px] text-slate-500 mt-1 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-5 -left-5 w-full h-full rounded-2xl border-2 border-blue-100" />
              <div className="absolute -bottom-5 -right-5 w-24 h-24 rounded-2xl bg-blue-50" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-110">
                <Image
                  src="/about.png"
                  alt="Bureau HK SYNDIC"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fondateurs */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">L&apos;équipe dirigeante</span>
            <h2 className="text-3xl font-bold text-slate-900 mt-3">Nos fondateurs</h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">Deux expertises complémentaires au service de votre copropriété</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {founders.map((f) => (
              <div key={f.role} className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">

                {/* Top accent */}
                <div className={`h-1.5 w-full ${f.accent}`} />

                <div className="p-8 flex flex-col flex-1">
                  {/* Avatar + role */}
                  <div className="flex items-center gap-5 mb-6">
                    <div className={`w-16 h-16 rounded-2xl ${f.accent} text-white flex items-center justify-center shrink-0 shadow-md`}>
                      {f.icon}
                    </div>
                    <div>
                      <div className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mb-1">Fondateur</div>
                      <h3 className="text-xl font-bold text-slate-800">{f.role}</h3>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-6">{f.bio}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                    {f.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-slate-50 text-slate-600 border border-slate-200 px-3 py-1 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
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
