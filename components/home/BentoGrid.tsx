"use client";

import Link from "next/link";
import { useRef } from "react";
import Icon3D from "@/components/icons-3d/Icon3D";
import Eyebrow from "@/components/ui/Eyebrow";
import Headline from "@/components/ui/Headline";
import BlurOrbs from "@/components/ui/BlurOrbs";
import { services, type Service } from "@/data/services";

function BentoCard({ s, className }: { s: Service; className: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    const rx = (0.5 - y / r.height) * 8, ry = (x / r.width - 0.5) * 8;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <Link
      ref={ref}
      href={`/services/${s.slug}`}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-7 transition-transform duration-200 ease-out ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), rgba(86,180,233,0.28), transparent 70%)" }}
      />
      <div className="relative space-y-4">
        <Icon3D icon={s.icon} size={60} />
        <h3 className="text-xl font-extrabold leading-tight">{s.navLabel}</h3>
        <p className="text-sm leading-relaxed text-navy-950/70">{s.cardText}</p>
      </div>
      <span className="relative mt-6 text-sm font-bold text-ocean-600">Explore Service ➔</span>
    </Link>
  );
}

// 12-col bento: row 1 = 7+5, row 2 = 4+4+4, row 3 = 12-wide closer (7th card)
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-6", "md:col-span-6"];

export default function BentoGrid() {
  return (
    <section id="services" className="section-pad relative scroll-mt-24">
      <BlurOrbs />
      <div className="container-x relative">
        <div className="max-w-3xl space-y-5">
          <Eyebrow>What We Do</Eyebrow>
          <Headline text="Full-Spectrum Digital & **Automation** Services" className="text-3xl md:text-5xl" />
          <p className="text-navy-950/70">Click any service to explore sub-services, 3D workflows, and tailored packages built around your business bottlenecks.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {services.map((s, i) => <BentoCard key={s.slug} s={s} className={spans[i]} />)}
        </div>
      </div>
    </section>
  );
}
