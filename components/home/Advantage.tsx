"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon3D from "@/components/icons-3d/Icon3D";
import type { IconKey } from "@/components/icons-3d/registry";
import Headline from "@/components/ui/Headline";

const steps: { n: string; title: string; text: string; icons: IconKey[] }[] = [
  { n: "01", title: "Architect & Brand", text: "We establish your legal foundation (US LLC), digital storefront (2D/3D Web & E-Commerce), and omnichannel social presence.", icons: ["flagShield", "browser", "instagram"] },
  { n: "02", title: "Automate & Extract", text: "We replace hours of repetitive manual labor with custom browser extensions, CRMs, AI bots, and precision data scrapers.", icons: ["puzzle", "chart", "bot"] },
  { n: "03", title: "Fuel With High-Intent Leads", text: "We fill your sales pipeline with hyper-targeted B2B/B2C decision-makers and data-backed paid ad campaigns.", icons: ["radar", "idCard", "target"] },
];

/** Pinned split section: left text swaps per step; right holographic stack is scrubbed by scroll. */
export default function Advantage() {
  const root = useRef<HTMLDivElement>(null);
  const stack = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top+=80",
          end: "+=" + window.innerHeight * 2.4,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setActive(Math.min(2, Math.floor(self.progress * 3))),
        },
      });
      tl.to(stack.current, { rotateY: -28, rotateX: 12, duration: 1 })
        .to(stack.current, { rotateY: 18, rotateX: -6, scale: 1.08, duration: 1 })
        .to(stack.current, { rotateY: 0, rotateX: 0, scale: 1, duration: 1 });
    });
    return () => mm.revert();
  }, []);

  const s = steps[active];

  return (
    <section className="section-pad">
      <div ref={root} className="container-x grid min-h-[70vh] items-center gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <Headline text="The Tizy Tech **Advantage**" className="text-3xl md:text-5xl" />
          <ol className="space-y-4">
            {steps.map((st, i) => (
              <li
                key={st.n}
                className={`glass-card rounded-3xl p-6 transition-all duration-300 ${i === active ? "scale-[1.02] opacity-100 shadow-[0_0_0_2px_rgba(86,180,233,0.7)]" : "opacity-55"}`}
              >
                <p className="text-sm font-bold text-ocean-600">Step {st.n}</p>
                <h3 className="mt-1 text-xl font-extrabold">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-950/75">{st.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="perspective-1000 grid place-items-center">
          <div ref={stack} className="relative h-[360px] w-full max-w-[460px]" style={{ transformStyle: "preserve-3d" }}>
            {[0, 1, 2].map((layer) => (
              <div
                key={layer}
                className="glass-card absolute inset-0 rounded-[2rem]"
                style={{ transform: `translateZ(${layer * 36 - 36}px) translate(${layer * 14}px, ${layer * -14}px)`, opacity: 1 - layer * 0.18 }}
              />
            ))}
            <div className="absolute inset-0 grid place-items-center" style={{ transform: "translateZ(90px)" }}>
              <div key={active} className="flex items-center gap-5">
                {s.icons.map((k, i) => <Icon3D key={k} icon={k} size={i === 1 ? 96 : 72} delay={i * 0.3} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
