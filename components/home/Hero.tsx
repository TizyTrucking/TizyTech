import { Cpu, Layers, Globe2 } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Headline from "@/components/ui/Headline";
import CtaButton from "@/components/ui/CtaButton";
import AbstractCurves from "@/components/ui/AbstractCurves";
import HeroStage from "./HeroStage";
import ScrollLink from "./ScrollLink";

const dock = [
  { Icon: Cpu, title: "AI & 3D Innovation", text: "Cutting-edge 2D/3D web experiences, custom software, and intelligent automation." },
  { Icon: Layers, title: "End-to-End Execution", text: "One unified partner for tech, branding, e-commerce, LLCs, and lead generation." },
  { Icon: Globe2, title: "Global Market Reach", text: "Dedicated execution tailored for Pakistan, UAE (Emirates), US, UK & Canada." },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-10 pt-8 md:px-8 md:pt-14">
      <AbstractCurves />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-7">
          <Eyebrow>National • Emirates • Worldwide Digital Partner</Eyebrow>
          <Headline as="h1" text="Turn Your Vision Into **Scalable** Digital Reality" className="text-4xl leading-[1.05] sm:text-5xl lg:text-6xl" />
          <p className="max-w-xl text-base leading-relaxed text-navy-950/75 md:text-lg">
            From high-converting 2D/3D websites, custom software, and AI workflow automation to US LLC formation, e-commerce account management, and high-intent B2B/B2C leads. Tizy Tech builds everything your business needs to dominate.
          </p>
          <div className="flex flex-wrap gap-3">
            <CtaButton subject="a Discovery Call">Book a Discovery Call ➔</CtaButton>
            <ScrollLink targetId="services">Explore Our Services</ScrollLink>
          </div>
        </div>
        <HeroStage />
      </div>

      <div className="glass-dock container-x relative mt-10 grid divide-y divide-white/70 rounded-3xl md:grid-cols-3 md:divide-x md:divide-y-0">
        {dock.map(({ Icon, title, text }) => (
          <div key={title} className="flex gap-4 p-6">
            <Icon className="mt-1 h-6 w-6 shrink-0 text-ocean-600" />
            <div>
              <h3 className="text-base font-extrabold">{title}</h3>
              <p className="mt-1 text-sm text-navy-950/70">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
