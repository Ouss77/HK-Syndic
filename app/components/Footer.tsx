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
                  <a href="mailto:syndic1998@gmail.com" className="hover:text-blue-600 transition-colors">
                    syndic1998@gmail.com
                  </a>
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
            <span>
              Conçu par{" "}
              <a
                href="https://www.oussamasassour.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-blue-500 transition-colors underline underline-offset-2 decoration-dotted"
              >
                Oussama Sassour
              </a>
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
}

