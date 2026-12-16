import { siteConfig } from "@/config/site";

export function buildWhatsAppUrl(message: string): string {
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

/** Pre-filled CTA message for a service or package name. */
export function ctaUrl(subject?: string): string {
  const msg = subject
    ? `Hi Tizy Tech! I would like to book a call and get a quote for ${subject}.`
    : "Hi Tizy Tech! I would like to book a discovery call.";
  return buildWhatsAppUrl(msg);
}

export interface QuoteForm {
  name: string;
  business: string;
  service: string;
  tier: string;
  market: string;
  details: string;
}

/** Structured message for the /contact quote builder. */
export function quoteUrl(f: QuoteForm): string {
  const lines = [
    "Hi Tizy Tech! New project requirements:",
    "",
    `*Name:* ${f.name || "-"}`,
    `*Business / Brand:* ${f.business || "-"}`,
    `*Service:* ${f.service || "-"}`,
    `*Package Tier:* ${f.tier || "-"}`,
    `*Target Market:* ${f.market || "-"}`,
    `*Details:* ${f.details || "-"}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}
