"use client";

export default function ScrollLink({ targetId, children }: { targetId: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
      className="glass-card inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold text-navy-950 transition-shadow hover:shadow-[0_0_28px_rgba(86,180,233,0.35)]"
    >
      {children}
    </button>
  );
}
