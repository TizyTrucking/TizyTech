import type { Metadata } from "next";
import { Building2, Mail, MessageCircle } from "lucide-react";
import Headline from "@/components/ui/Headline";
import AbstractCurves from "@/components/ui/AbstractCurves";
import CtaButton from "@/components/ui/CtaButton";
import QuoteBuilder from "@/components/contact/QuoteBuilder";
import { SocialPills } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contact | Tizy Tech" };

export default function ContactPage() {
  return (
    <section className="section-pad relative isolate overflow-hidden">
      <AbstractCurves variant="soft" />
      <div className="container-x relative">
        <div className="max-w-3xl space-y-5">
          <Headline as="h1" text="Let’s Build & **Automate** Together" className="text-4xl leading-[1.06] md:text-6xl" />
          <p className="text-navy-950/75 md:text-lg">Reach out directly on WhatsApp or configure your project requirements below to start an instant conversation with our team.</p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="glass-card rounded-3xl p-7">
              <MessageCircle className="h-7 w-7 text-ocean-600" />
              <h2 className="mt-4 text-lg font-extrabold">Instant WhatsApp Line</h2>
              <p className="mt-1 text-navy-950/75">{siteConfig.whatsappDisplay}</p>
              <CtaButton className="mt-5">Chat on WhatsApp ➔</CtaButton>
            </div>
            <div className="glass-card rounded-3xl p-7">
              <Building2 className="h-7 w-7 text-ocean-600" />
              <h2 className="mt-4 text-lg font-extrabold">Headquarters</h2>
              <p className="mt-1 text-navy-950/75">{siteConfig.address}</p>
            </div>
            <div className="glass-card rounded-3xl p-7">
              <Mail className="h-7 w-7 text-ocean-600" />
              <h2 className="mt-4 text-lg font-extrabold">Official Email</h2>
              {/* TODO: Replace with official email */}
              <a className="mt-1 block text-navy-950/75 hover:text-ocean-600" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
            <div className="glass-card rounded-3xl p-7">
              <h2 className="mb-4 text-lg font-extrabold">Social Channels</h2>
              <SocialPills />
            </div>
          </div>
          <QuoteBuilder />
        </div>
      </div>
    </section>
  );
}
