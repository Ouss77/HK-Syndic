import Link from "next/link";

export default function CompactCTA() {
  return (
    <div className="bg-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <p className="text-[10px] font-bold text-blue-300 tracking-widest uppercase mb-1">
            Syndic professionnel · Casablanca
          </p>
          <p className="text-lg font-bold text-white">Besoin d&apos;un syndic professionnel ?</p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href="tel:0619460032"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl px-5 py-2.5 transition text-sm font-medium"
          >
            <svg className="w-4 h-4 text-blue-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            06 19 46 00 32
          </a>
          <Link
            href="/contact"
            className="bg-white text-slate-800 font-bold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition text-sm shadow-sm"
          >
            Demander un devis
          </Link>
        </div>
      </div>
    </div>
  );
}
