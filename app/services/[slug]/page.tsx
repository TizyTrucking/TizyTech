import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Icon3D from "@/components/icons-3d/Icon3D";
import IconCluster from "@/components/icons-3d/IconCluster";
import Headline from "@/components/ui/Headline";
import Eyebrow from "@/components/ui/Eyebrow";
import CtaButton from "@/components/ui/CtaButton";
import AbstractCurves from "@/components/ui/AbstractCurves";
import { getService, processSteps, services } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = getService(params.slug);
  return s ? { title: `${s.pageBadge} | Tizy Tech`, description: s.subtext } : {};
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const s = getService(params.slug);
  if (!s) notFound();

  return (
    <>
      <section className="section-pad relative isolate overflow-hidden !pb-16">
        <AbstractCurves variant="soft" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <Eyebrow>{s.pageBadge}</Eyebrow>
            <Headline as="h1" text={s.h1} className="text-4xl leading-[1.06] md:text-5xl lg:text-6xl" />
            <p className="max-w-xl leading-relaxed text-navy-950/75 md:text-lg">{s.subtext}</p>
            <CtaButton subject={s.navLabel}>Book a Discovery Call ➔</CtaButton>
          </div>
          <IconCluster icons={s.heroIcons} />
        </div>
      </section>

      <section className="section-pad !pt-8">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">What we deliver</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.subServices.map((sub, i) => (
              <article key={sub.title} className="glass-card rounded-3xl p-7">
                <Icon3D icon={sub.icon} size={56} delay={i * 0.25} />
                <h3 className="mt-5 text-lg font-extrabold leading-snug">{sub.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-950/75">{sub.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad !pt-8">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">How we work</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {processSteps.map((st) => (
              <li key={st.n} className="glass-card rounded-3xl p-7">
                <span className="font-heading text-4xl font-extrabold text-gradient-brand">{st.n}</span>
                <h3 className="mt-3 text-lg font-extrabold">{st.title}</h3>
                <p className="mt-2 text-sm text-navy-950/75">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad !pt-8">
        <div className="container-x">
          <h2 className="text-3xl md:text-4xl">{s.navLabel} packages</h2>
          <p className="mt-3 max-w-2xl text-navy-950/70">Scoped to your market and goals. No fixed prices: book a call for a custom quote.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {s.packages.map((p) => (
              <article
                key={p.tier}
                className={`glass-card relative flex flex-col rounded-3xl p-7 ${p.popular ? "shadow-[0_0_0_2px_rgba(14,90,138,0.6),0_30px_60px_rgba(4,21,45,0.12)] md:-translate-y-3" : ""}`}
              >
                {p.popular && <span className="absolute -top-3 left-7 rounded-full bg-navy-950 px-4 py-1 text-xs font-bold text-white">Most Popular</span>}
                <p className="text-sm font-bold text-ocean-600">Tier {p.tierNumber}</p>
                <h3 className="mt-1 text-xl font-extrabold">{p.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-950/75">{p.description}</p>
                <CtaButton subject={`${s.navLabel}, ${p.name} package`} className="mt-6 w-full">Get Custom Quote on WhatsApp ➔</CtaButton>
              </article>
            ))}
          </div>
          {s.note && <p className="mt-8 max-w-3xl text-xs leading-relaxed text-navy-950/55">{s.note}</p>}
        </div>
      </section>
    </>
  );
}
