import Headline from "@/components/ui/Headline";
import CtaButton from "@/components/ui/CtaButton";

export default function ConversionBanner() {
  return (
    <section className="px-3 pb-20 md:px-6">
      <div className="container-x relative overflow-hidden rounded-[2.5rem] bg-navy-950 px-8 py-16 text-center md:px-16 md:py-20">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
          <path d="M-50 330 C 300 180, 700 420, 1250 120" stroke="#56B4E9" strokeWidth="2" fill="none" opacity="0.55" />
          <path d="M-50 380 C 340 240, 760 440, 1250 190" stroke="#0E5A8A" strokeWidth="3" fill="none" opacity="0.7" />
        </svg>
        <div className="absolute inset-4 rounded-[2rem] border border-white/10 bg-white/[0.03] backdrop-blur-sm" aria-hidden />
        <div className="relative mx-auto max-w-3xl space-y-6">
          <Headline light text="Have a Bottleneck to Automate or a Brand to Scale?" className="text-3xl md:text-5xl" />
          <p className="text-white/75">Connect directly with our strategy team on WhatsApp to discuss your requirements and receive a tailored roadmap.</p>
          <CtaButton variant="light" subject="a tailored roadmap">Book Your Free Call on WhatsApp ➔ (+92 304 6507258)</CtaButton>
        </div>
      </div>
    </section>
  );
}
