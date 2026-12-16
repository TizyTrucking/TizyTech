"use client";

import { useRef } from "react";
import { ctaUrl } from "@/lib/whatsapp";

interface Props {
  children: React.ReactNode;
  /** Service or package name inserted in the WhatsApp message. */
  subject?: string;
  variant?: "solid" | "glass" | "light";
  className?: string;
}

const styles = {
  solid: "bg-navy-950 text-white hover:shadow-[0_0_32px_rgba(86,180,233,0.55)]",
  glass: "glass-card text-navy-950 hover:shadow-[0_0_28px_rgba(86,180,233,0.35)]",
  light: "bg-white text-navy-950 hover:shadow-[0_0_32px_rgba(86,180,233,0.6)]",
} as const;

/** Magnetic pill button that opens a pre-filled WhatsApp chat. */
export default function CtaButton({ children, subject, variant = "solid", className = "" }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <a
      ref={ref}
      href={ctaUrl(subject)}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={move}
      onPointerLeave={reset}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-[transform,box-shadow] duration-200 ease-out ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
