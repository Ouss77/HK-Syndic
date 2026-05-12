import Link from "next/link";

function BuildingIcon({ color = "#1e3a5f" }: { color?: string }) {
  return (
    <svg viewBox="0 0 26 40" className="h-8 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Spire */}
      <line x1="13" y1="0" x2="13" y2="5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      {/* Top tier */}
      <rect x="9" y="5" width="8" height="9" rx="0.4" stroke={color} strokeWidth="1.2" fill="none" />
      <rect x="11" y="7.5" width="2" height="2.5" rx="0.3" fill={color} opacity="0.5" />
      <rect x="14" y="7.5" width="2" height="2.5" rx="0.3" fill={color} opacity="0.5" />
      {/* Middle tier */}
      <rect x="5" y="14" width="16" height="11" rx="0.4" stroke={color} strokeWidth="1.2" fill="none" />
      <rect x="7.5"  y="16.5" width="2.5" height="2.5" rx="0.3" fill={color} opacity="0.5" />
      <rect x="11.8" y="16.5" width="2.5" height="2.5" rx="0.3" fill={color} opacity="0.5" />
      <rect x="16"   y="16.5" width="2.5" height="2.5" rx="0.3" fill={color} opacity="0.5" />
      {/* Base tier */}
      <rect x="1" y="25" width="24" height="15" rx="0.4" stroke={color} strokeWidth="1.2" fill="none" />
      <rect x="3.5"  y="27.5" width="3" height="3" rx="0.3" fill={color} opacity="0.5" />
      <rect x="11.5" y="27.5" width="3" height="3" rx="0.3" fill={color} opacity="0.5" />
      <rect x="19.5" y="27.5" width="3" height="3" rx="0.3" fill={color} opacity="0.5" />
      {/* Door */}
      <rect x="10.5" y="33" width="5" height="7" rx="0.5" fill={color} opacity="0.6" />
    </svg>
  );
}

export default function Logo({ href = "/", className = "" }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={`shrink-0 select-none ${className}`}>
      <div className="flex flex-col items-center py-2">
        <div className="flex items-end gap-1 leading-none">
          <span className="text-[21px] font-bold tracking-[0.14em] text-[#1e3a5f]">HK S</span>
          <BuildingIcon color="#1e3a5f" />
          <span className="text-[21px] font-bold tracking-[0.14em] text-[#1e3a5f]">NDIC</span>
        </div>
        <p className="text-[9px] text-[#1e3a5f]/65 tracking-[0.22em] mt-1">Votre partenaire immobilier</p>
        <div className="w-full h-px bg-[#1e3a5f]/35 my-1.5" />
        <p className="text-[8px] font-bold text-[#1e3a5f] tracking-[0.3em] uppercase">SYNDIC PROFESSIONNEL</p>
      </div>
    </Link>
  );
}

export function LogoLight({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="shrink-0 select-none">
      <div className="flex flex-col items-center py-2">
        <div className="flex items-end gap-1 leading-none">
          <span className="text-[21px] font-bold tracking-[0.14em] text-white">HK S</span>
          <BuildingIcon color="white" />
          <span className="text-[21px] font-bold tracking-[0.14em] text-white">NDIC</span>
        </div>
        <p className="text-[9px] text-white/65 tracking-[0.22em] mt-1">Votre partenaire immobilier</p>
        <div className="w-full h-px bg-white/35 my-1.5" />
        <p className="text-[8px] font-bold text-white tracking-[0.3em] uppercase">SYNDIC PROFESSIONNEL</p>
      </div>
    </Link>
  );
}
