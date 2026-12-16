import { MessageCircle } from "lucide-react";
import { ctaUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";

export default function WhatsAppOrb() {
  return (
    <a
      href={ctaUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp ${siteConfig.whatsappDisplay}`}
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-navy-950 text-white shadow-[0_12px_30px_rgba(4,21,45,0.35)] transition-transform hover:scale-105"
    >
      <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-glow/60" />
      <MessageCircle className="relative h-6 w-6" />
    </a>
  );
}
