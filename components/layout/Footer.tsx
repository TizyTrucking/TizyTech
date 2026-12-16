import Link from "next/link";
import TizyFullLogo from "@/components/brand/TizyFullLogo";
import { iconRegistry, type IconKey } from "@/components/icons-3d/registry";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { ctaUrl } from "@/lib/whatsapp";

type SocialKey = keyof typeof siteConfig.socials;

export const socialLinks: { key: SocialKey; icon: IconKey; label: string }[] = [
  { key: "instagram", icon: "instagram", label: "Instagram" },
  { key: "facebook", icon: "facebook", label: "Facebook" },
  { key: "tiktok", icon: "tiktok", label: "TikTok" },
  { key: "youtube", icon: "youtube", label: "YouTube" },
  { key: "threads", icon: "threads", label: "Threads" },
  { key: "reddit", icon: "reddit", label: "Reddit" },
  { key: "linkedin", icon: "linkedin", label: "LinkedIn" },
  { key: "x", icon: "xTwitter", label: "X" },
  { key: "whatsappChannel", icon: "whatsappChannel", label: "WhatsApp Channel" },
];

export function SocialPills({ tone = "light" }: { tone?: "light" | "dark" }) {
  const cls =
    tone === "dark"
      ? "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20 hover:text-cyan-glow"
      : "glass-card text-navy-950 hover:text-ocean-600";
  return (
    <div className="flex flex-wrap gap-2">
      {socialLinks.map(({ key, icon, label }) => {
        const href: string = siteConfig.socials[key];
        const Icon = iconRegistry[icon].Icon;
        const external = href.startsWith("http");
        return (
          <a
            key={key}
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${cls}`}
          >
            <Icon style={{ width: 18, height: 18 }} color="currentColor" strokeWidth={2} />
          </a>
        );
      })}
    </div>
  );
}

export default function Footer() {
  const link = "hover:text-cyan-glow";
  return (
    <footer className="px-3 pb-6 md:px-6">
      <div className="container-x relative overflow-hidden rounded-[2rem] bg-navy-950 p-8 text-white md:p-12">
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <path d="M-50 520 C 300 360, 700 640, 1250 280" stroke="#56B4E9" strokeWidth="2" fill="none" opacity="0.35" />
          <path d="M-50 580 C 340 440, 760 680, 1250 350" stroke="#648CAD" strokeWidth="3" fill="none" opacity="0.4" />
          <circle cx="1080" cy="120" r="190" fill="#305B80" opacity="0.22" />
        </svg>

        <div className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <TizyFullLogo idPrefix="foot" invert />
            <p className="text-sm leading-relaxed text-white/70">
              Engineering next-generation digital experiences, custom software, business automation, and global growth engines for ambitious brands across Pakistan, the Emirates, and Worldwide.
            </p>
            <SocialPills tone="dark" />
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">Services</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {services.map((s) => (
                <li key={s.slug}><Link className={link} href={`/services/${s.slug}`}>{s.navLabel}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">Company</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><Link className={link} href="/">Home</Link></li>
              <li><Link className={link} href="/packages">Service Packages</Link></li>
              <li><Link className={link} href="/about">About Tizy Tech</Link></li>
              <li><a className={link} href={ctaUrl()} target="_blank" rel="noopener noreferrer">Book a Discovery Call</a></li>
              <li><Link className={link} href="/privacy">Privacy Policy</Link></li>
              <li><Link className={link} href="/terms">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-extrabold">Headquarters &amp; Direct Contact</h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><span className="font-semibold text-white">Address:</span> {siteConfig.address}</li>
              <li>
                <span className="font-semibold text-white">WhatsApp / Direct:</span>{" "}
                <a className={link} href={ctaUrl()} target="_blank" rel="noopener noreferrer">{siteConfig.whatsappDisplay}</a>
              </li>
              {/* TODO: Replace with official email */}
              <li><span className="font-semibold text-white">Email:</span> <a className={link} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
              <li><span className="font-semibold text-white">Operating Markets:</span> {siteConfig.markets}</li>
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-navy-950/50">© {new Date().getFullYear()} Tizy Tech. All rights reserved.</p>
    </footer>
  );
}
