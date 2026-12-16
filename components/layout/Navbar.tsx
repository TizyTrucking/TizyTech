"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import TizyFullLogo from "@/components/brand/TizyFullLogo";
import Icon3D from "@/components/icons-3d/Icon3D";
import CtaButton from "@/components/ui/CtaButton";
import { services } from "@/data/services";

const links = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mega, setMega] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);

  useEffect(() => { setMega(false); setMobile(false); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setMega(false); setMobile(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (href: string) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active(href) ? "text-ocean-600" : "text-navy-950 hover:text-ocean-600"}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6" onMouseLeave={() => setMega(false)}>
      <nav className="glass-dock container-x flex items-center justify-between rounded-full px-4 py-2.5 md:px-6" aria-label="Main">
        <Link href="/" aria-label="Tizy Tech home"><TizyFullLogo idPrefix="nav" /></Link>

        <div className="hidden items-center gap-1 md:flex">
          <Link href="/" className={linkCls("/")}>Home</Link>
          <button
            type="button"
            aria-expanded={mega}
            aria-haspopup="true"
            onMouseEnter={() => setMega(true)}
            onClick={() => setMega((v) => !v)}
            className={`inline-flex items-center gap-1 ${linkCls("/services")}`}
          >
            Services <ChevronDown className={`h-4 w-4 transition-transform ${mega ? "rotate-180" : ""}`} />
          </button>
          {links.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <CtaButton className="hidden !px-5 !py-2.5 md:inline-flex">Book a Call ➔</CtaButton>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full md:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((v) => !v)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Desktop mega-menu */}
      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="container-x absolute inset-x-3 top-[4.6rem] hidden md:inset-x-6 md:block"
          >
            <div className="glass-dock mx-auto grid max-w-5xl grid-cols-2 gap-2 rounded-3xl p-4 lg:grid-cols-3">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-white/80"
                >
                  <Icon3D icon={s.icon} size={44} float={false} />
                  <span>
                    <span className="block text-sm font-bold text-navy-950 group-hover:text-ocean-600">{s.navLabel}</span>
                    <span className="block text-xs text-navy-950/60">{s.tagline}</span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="glass-dock mt-2 max-h-[80vh] overflow-y-auto rounded-3xl p-4 md:hidden"
          >
            <Link href="/" className="block rounded-xl px-3 py-3 font-semibold">Home</Link>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 font-semibold"
              onClick={() => setMobileServices((v) => !v)}
              aria-expanded={mobileServices}
            >
              Services <ChevronDown className={`h-4 w-4 transition-transform ${mobileServices ? "rotate-180" : ""}`} />
            </button>
            {mobileServices && (
              <div className="mb-2 space-y-1 pl-2">
                {services.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-xl px-2 py-2">
                    <Icon3D icon={s.icon} size={34} float={false} />
                    <span className="text-sm font-semibold">{s.navLabel}</span>
                  </Link>
                ))}
              </div>
            )}
            {links.slice(1).map((l) => (
              <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-3 font-semibold">{l.label}</Link>
            ))}
            <CtaButton className="mt-3 w-full">Book a Call ➔</CtaButton>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
