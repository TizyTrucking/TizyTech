"use client";

import { useState } from "react";
import { quoteUrl, type QuoteForm } from "@/lib/whatsapp";
import { services } from "@/data/services";

const tiers = ["Starter", "Growth", "Enterprise", "Custom"];
const markets = ["Pakistan", "UAE Emirates", "US-UK-Canada", "Global"];

const field = "w-full rounded-2xl border border-white/80 bg-white/70 px-4 py-3 text-sm outline-none transition-shadow placeholder:text-navy-950/40 focus:shadow-[0_0_0_2px_rgba(86,180,233,0.7)]";

export default function QuoteBuilder() {
  const [f, setF] = useState<QuoteForm>({
    name: "", business: "", service: services[0].navLabel, tier: tiers[1], market: markets[0], details: "",
  });
  const set = (k: keyof QuoteForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(quoteUrl(f), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={submit} className="glass-card space-y-4 rounded-3xl p-7 md:p-9">
      <label className="block space-y-1.5 text-sm font-semibold">Your Name
        <input required className={field} value={f.name} onChange={set("name")} autoComplete="name" />
      </label>
      <label className="block space-y-1.5 text-sm font-semibold">Business / Brand Name
        <input className={field} value={f.business} onChange={set("business")} autoComplete="organization" />
      </label>
      <label className="block space-y-1.5 text-sm font-semibold">Select Service Category
        <select className={field} value={f.service} onChange={set("service")}>
          {services.map((s) => <option key={s.slug}>{s.navLabel}</option>)}
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm font-semibold">Select Package Tier
          <select className={field} value={f.tier} onChange={set("tier")}>{tiers.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <label className="block space-y-1.5 text-sm font-semibold">Target Market
          <select className={field} value={f.market} onChange={set("market")}>{markets.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-semibold">Brief Project Details
        <textarea rows={4} className={field} value={f.details} onChange={set("details")} />
      </label>
      <button type="submit" className="w-full rounded-full bg-navy-950 px-7 py-3.5 text-sm font-bold text-white transition-shadow hover:shadow-[0_0_32px_rgba(86,180,233,0.55)]">
        Send Requirements on WhatsApp ➔
      </button>
    </form>
  );
}
