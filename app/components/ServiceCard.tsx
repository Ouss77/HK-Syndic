import type { ReactNode } from "react";

const COLORS = [
  { border: "#3b82f6", iconBg: "bg-slate-50", iconText: "text-blue-600" },
  { border: "#10b981", iconBg: "bg-emerald-50", iconText: "text-emerald-600" },
  { border: "#8b5cf6", iconBg: "bg-violet-50", iconText: "text-violet-600" },
  { border: "#f97316", iconBg: "bg-orange-50", iconText: "text-orange-500" },
  { border: "#0891b2", iconBg: "bg-cyan-50", iconText: "text-cyan-600" },
];

export default function ServiceCard({
  title,
  desc,
  icon,
  index = 0,
}: {
  title: string;
  desc: string;
  icon?: ReactNode;
  index?: number;
}) {
  const color = COLORS[index % COLORS.length];

  return (
    <div
      className="group bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      style={{ borderTop: `3px solid ${color.border}` }}
    >
      <div className={`w-14 h-14 rounded-2xl ${color.iconBg} flex items-center justify-center text-2xl mb-5 group-hover:scale-105 transition-transform duration-300`}>
        {icon ?? "🏢"}
      </div>
      <h3 className="font-bold text-slate-800 text-lg leading-snug mb-3">{title}</h3>
      <p className="text-slate-500 leading-relaxed text-sm">{desc}</p>
    </div>
  );
}

