import Link from "next/link";
import Logo from "./Logo";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/about", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/references", label: "Références" },
  { href: "/moyens", label: "Moyens" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer>

      {/* Main footer – light */}
      <div className="bg-slate-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            {/* Brand */}
            <div className="space-y-4">
              <Logo />
              <p className="text-sm text-slate-500 leading-relaxed">
                Gestion moderne, rigoureuse et transparente de votre copropriété. Nous valorisons votre patrimoine avec sérieux et proximité.
              </p>
              <div className="flex gap-2 pt-1">
                {[
                  { d: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z", label: "Facebook" },
                  { d: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z", label: "LinkedIn" },
                ].map(({ d, label }) => (
                  <a key={label} href="#" aria-label={label} className="w-11 h-11 rounded-lg border border-gray-300 bg-white hover:border-blue-400 hover:text-blue-600 flex items-center justify-center text-slate-500 transition">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-5">Navigation</h4>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Infos */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest mb-5">Informations</h4>
              <ul className="space-y-3 text-sm text-slate-500">
                <li className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>LOT FLORIDA CENTER PARK 1, Casablanca</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>contact@hksyndic.ma</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <svg className="w-4 h-4 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Lun – Ven : 09h – 18h</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} HK SYNDIC · Tous droits réservés</span>
            <span>Gestion de copropriété professionnelle à Casablanca</span>
          </div>
        </div>
      </div>

    </footer>
  );
}

