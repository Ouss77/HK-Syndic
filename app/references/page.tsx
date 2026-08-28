import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CompactCTA from "../components/CompactCTA";

export const metadata: Metadata = {
  title: "Nos Références – Copropriétés gérées à Casablanca",
  description:
    "Plus de 200 copropriétés font confiance à HK SYNDIC à Casablanca et Mohammedia. Découvrez nos références : Bourgogne, Maarif, Californie, CIL et bien d'autres.",
  keywords: [
    "références syndic Casablanca",
    "copropriétés gérées Casablanca",
    "syndic Maroc références",
    "gestion copropriété Maarif",
    "gestion immeuble Casablanca",
    "syndic professionnel Maroc",
  ],
  alternates: { canonical: "https://hksyndic.ma/references" },
  openGraph: {
    url: "https://hksyndic.ma/references",
    title: "Références HK SYNDIC – Copropriétés gérées à Casablanca",
    description:
      "Découvrez les copropriétés gérées par HK SYNDIC à Casablanca, Mohammedia et environs. Plus de 200 résidences accompagnées.",
    images: [{ url: "/logoHK.png", width: 400, height: 200, alt: "Références HK SYNDIC – Syndic Casablanca" }],
  },
};

const refs = [
  { name: "Bourgogne",          lots: 80,  city: "Casablanca", img: "/references/bourgone.png" },
  { name: "Centre ville",       lots: 82,  city: "Casablanca", img: "/references/centreville.avif" },
  { name: "Maarif extension",   lots: 141, city: "Casablanca", img: "/references/maarif.webp" },
  { name: "Beauséjour",         lots: 60,  city: "Casablanca", img: "/references/beausejour.webp" },
  { name: "C.I.L",              lots: 90,  city: "Casablanca", img: "/references/cil.png" },
  { name: "Californie",         lots: 21,  city: "Casablanca", img: "/references/californie.jpg" },
  { name: "Hay Moulay Rachid",  lots: 31,  city: "Casablanca", img: "/references/moulayrchid.webp" },
  { name: "Route d'El Jadida",  lots: 50,  city: "Casablanca", img: "/references/routejdida.jpg" },
  { name: "Mohammedia",         lots: 192, city: "Mohammedia", img: "/references/mohamadia.webp" },
  { name: "Bouznika",          lots: 170, city: "Bouznika", img: "/references/bouzenika.jpg" },
  { name: "HAY MOHAMMEDI",     lots: 575, city: "Casablanca", img: "/references/hay-mohammedi.jpg" },
];

const totalLots = refs.reduce((acc, r) => acc + r.lots, 0);

export default function References() {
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
            <span className="text-white">Références</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight max-w-2xl mb-5 hero-fade-2">
            Ils nous font confiance
          </h1>
          <div className="flex flex-wrap gap-4 hero-fade-3">
            {[
              { value: refs.length, label: "Résidences" },
              { value: `${totalLots}+`, label: "Lots" },
              { value: "Casablanca", label: "Zone principale" },
            ].map((s) => (
              <div key={s.label} className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-center">
                <div className="text-lg font-bold">{s.value}</div>
                <div className="text-blue-200 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* References grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {refs.map((r) => (
              <div
                key={r.name}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={r.img}
                    alt={r.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
                  {/* Lots badge */}
                  <div className="absolute top-3 right-3 bg-slate-700 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {r.lots} lots
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-800 text-base">{r.name}</h3>
                    <div className="flex items-center gap-1.5 mt-1">
                      <svg className="w-3.5 h-3.5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-xs text-slate-500">{r.city}</span>
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-xl bg-slate-50 text-blue-600 flex items-center justify-center group-hover:bg-slate-700 group-hover:text-white transition-colors duration-300">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial band */}
      {/* <section className="py-16 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase">Témoignages</span>
            <h2 className="heading-lg mt-3">Ce que disent nos clients</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "Une gestion rigoureuse et transparente. Les comptes rendus sont clairs et l'équipe est toujours disponible.",
                author: "Copropriétaire",
                residence: "Maarif Extension",
              },
              {
                quote: "Enfin un syndic réactif ! Les interventions sont rapides et les charges bien maîtrisées depuis qu'HK SYNDIC nous gère.",
                author: "Membre du Conseil Syndical",
                residence: "Mohammedia",
              },
              {
                quote: "Sérieux, professionnel et à l'écoute. Je recommande HK SYNDIC à toutes les copropriétés qui cherchent un vrai partenaire.",
                author: "Copropriétaire",
                residence: "Californie",
              },
            ].map((t) => (
              <div key={t.residence} className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                <svg className="w-8 h-8 text-blue-200 mb-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-slate-600 text-sm leading-relaxed italic mb-5">&ldquo;{t.quote}&rdquo;</p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="font-semibold text-slate-800 text-sm">{t.author}</div>
                  <div className="text-xs text-blue-600 mt-0.5">{t.residence}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      <CompactCTA />

    </div>
  );
}

