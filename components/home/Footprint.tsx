import { Building2, Globe2, MapPinned } from "lucide-react";
import Headline from "@/components/ui/Headline";

const markets = [
  { Icon: MapPinned, title: "Pakistan (National)", text: "Empowering local enterprises, startups, and brands with modern websites, automation, social media growth, and custom software." },
  { Icon: Building2, title: "United Arab Emirates (Emirates)", text: "Delivering premium corporate web design, performance marketing, CRM solutions, and B2B lead pipelines for Dubai & UAE businesses." },
  { Icon: Globe2, title: "Worldwide (US • UK • Canada)", text: "US LLC formation, multi-platform e-commerce account partnerships, and hyper-targeted Western B2B/B2C lead generation." },
];

export default function Footprint() {
  return (
    <section className="section-pad">
      <div className="container-x">
        <Headline text="Local Roots, **Global** Execution" className="max-w-3xl text-3xl md:text-5xl" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {markets.map(({ Icon, title, text }) => (
            <div key={title} className="glass-card rounded-3xl p-8">
              <Icon className="h-8 w-8 text-ocean-600" />
              <h3 className="mt-5 text-xl font-extrabold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-950/75">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
