import type { Metadata } from "next";
import { Bot, Crosshair, Globe2, Handshake } from "lucide-react";
import Headline from "@/components/ui/Headline";
import AbstractCurves from "@/components/ui/AbstractCurves";

export const metadata: Metadata = { title: "About Tizy Tech" };

const pillars = [
  { Icon: Bot, title: "AI-First & Automation Mindset", text: "We eliminate manual bottlenecks so businesses scale faster with leaner teams." },
  { Icon: Crosshair, title: "Tailored Around Your Exact Problem", text: "Every website, scraper, extension, and lead list is built around your specific requirements, never cookie-cutter templates." },
  { Icon: Globe2, title: "Global Standards, Agile Execution", text: "Delivering international-grade quality for clients in Pakistan, Dubai/UAE, the US, UK, and Canada." },
  { Icon: Handshake, title: "Long-Term Partnership Approach", text: "From forming your US LLC to protecting your e-commerce account health, we stay with you beyond launch." },
];

export default function AboutPage() {
  return (
    <>
      <section className="section-pad relative isolate overflow-hidden !pb-12">
        <AbstractCurves variant="soft" />
        <div className="container-x relative max-w-4xl space-y-5">
          <Headline as="h1" text="Engineering the Future of **Digital** Execution" className="text-4xl leading-[1.06] md:text-6xl" />
          <p className="max-w-2xl text-navy-950/75 md:text-lg">
            Headquartered in Pakistan and serving ambitious businesses across the Emirates and Worldwide, Tizy Tech unites creative 3D design, custom software engineering, automation, and performance growth under one roof.
          </p>
        </div>
      </section>
      <section className="px-5 pb-24 md:px-8">
        <div className="container-x grid gap-5 sm:grid-cols-2">
          {pillars.map(({ Icon, title, text }) => (
            <article key={title} className="glass-card rounded-3xl p-8">
              <Icon className="h-8 w-8 text-ocean-600" />
              <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-950/75">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
