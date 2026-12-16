"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import Icon3D from "@/components/icons-3d/Icon3D";
import CtaButton from "@/components/ui/CtaButton";
import { services } from "@/data/services";

/** Category tabs + the 3 tiers of the active category only. No prices anywhere. */
export default function PackageExplorer({ initial = 0 }: { initial?: number }) {
  const [idx, setIdx] = useState(initial);
  const s = services[idx];

  return (
    <div>
      <div role="tablist" aria-label="Service categories" className="glass-card flex gap-2 overflow-x-auto rounded-full p-2 md:flex-wrap md:justify-center">
        {services.map((sv, i) => (
          <button
            key={sv.slug}
            role="tab"
            id={`tab-${sv.slug}`}
            aria-selected={i === idx}
            aria-controls="package-panel"
            onClick={() => setIdx(i)}
            className={`shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${i === idx ? "bg-navy-950 text-white" : "text-navy-950 hover:bg-white/70"}`}
          >
            {sv.tabLabel}
          </button>
        ))}
      </div>

      <div id="package-panel" role="tabpanel" aria-labelledby={`tab-${s.slug}`} className="mt-10 grid gap-6 md:grid-cols-3">
        {s.packages.map((p) => (
          <article
            key={p.tier}
            className={`glass-card relative flex flex-col rounded-3xl p-7 ${p.popular ? "shadow-[0_0_0_2px_rgba(14,90,138,0.6),0_30px_60px_rgba(4,21,45,0.12)] md:-translate-y-3" : ""}`}
          >
            {p.popular && (
              <span className="absolute -top-3 left-7 rounded-full bg-navy-950 px-4 py-1 text-xs font-bold text-white">Most Popular</span>
            )}
            <Icon3D icon={s.icon} size={48} float={false} />
            <p className="mt-5 text-sm font-bold text-ocean-600">{p.tier}</p>
            <h3 className="mt-1 text-xl font-extrabold">{p.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-950/75">
              <Check className="mr-1.5 inline h-4 w-4 text-ocean-600" aria-hidden />
              {p.description}
            </p>
            <CtaButton subject={`${s.navLabel}, ${p.name} package`} className="mt-6 w-full">
              Book a Call for Quote ➔
            </CtaButton>
          </article>
        ))}
      </div>
      {s.note && <p className="mt-6 text-center text-xs text-navy-950/55">{s.note}</p>}
    </div>
  );
}
