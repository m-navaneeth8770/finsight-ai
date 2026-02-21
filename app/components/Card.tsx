import React from "react";

interface CardProps {
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
}

export default function Card({
  title,
  description,
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`group bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:scale-[1.02] hover:-translate-y-1 ${className}`}
    >
      <h3 className="text-2xl font-semibold text-white mb-4 tracking-tight group-hover:text-blue-400 transition-all duration-300">{title}</h3>
      <p className="text-slate-300 leading-relaxed font-light group-hover:text-slate-200 transition-colors duration-300">{description}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
