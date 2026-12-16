"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TizyMonogram from "@/components/brand/TizyMonogram";
import Icon3D from "@/components/icons-3d/Icon3D";
import type { IconKey } from "@/components/icons-3d/registry";
import { higgsfieldAssets } from "@/config/assets";
import type { SceneStage } from "./HeroScene";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

interface Step { id: string; label: string; icons: IconKey[]; ms: number }

/** Timed sequence: logo, then one whole category of icons at a time. Scrolling scrubs logo -> laptop. */
const steps: Step[] = [
  { id: "logo", label: "Tizy Tech", icons: [], ms: 3200 },
  { id: "social", label: "Social Media", icons: ["instagram", "facebook", "tiktok", "youtube", "threads", "reddit", "linkedin", "xTwitter", "whatsappChannel"], ms: 3800 },
  { id: "automation", label: "Automation & Scraping", icons: ["bot", "magnet", "sheet", "bolt", "gears", "workflow"], ms: 3600 },
  { id: "web", label: "Web Design & Development", icons: ["browser", "code", "cube", "palette", "devices", "rocket"], ms: 3600 },
  { id: "ecom", label: "E-Commerce", icons: ["amazon", "ebay", "walmart", "shopify", "etsy", "tiktokShop"], ms: 3600 },
];

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

export default function HeroStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [visible, setVisible] = useState(true);
  const [gl, setGl] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [small, setSmall] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [idx, setIdx] = useState(0);

  const v1 = higgsfieldAssets.heroStage1;
  const v2 = higgsfieldAssets.heroStage2;

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    const ok = webglOk() && !v1;
    setGl(ok);
    const onResize = () => setSmall(window.innerWidth < 640);
    const onScroll = () => setScrolled(window.scrollY / (window.innerHeight * 0.9) > 0.12);
    onResize(); onScroll();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    const el = wrap.current;
    let io: IntersectionObserver | undefined;
    if (el) {
      io = new IntersectionObserver(([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting && ok && !r) setMount(true);
      }, { rootMargin: "200px" });
      io.observe(el);
    }
    return () => { io?.disconnect(); window.removeEventListener("resize", onResize); window.removeEventListener("scroll", onScroll); };
  }, [v1]);

  // Advance step by step; paused when off-screen, scrolled down, or reduced motion
  useEffect(() => {
    if (reduced || !visible || scrolled) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % steps.length), steps[idx].ms);
    return () => clearTimeout(t);
  }, [idx, reduced, visible, scrolled]);

  const step = steps[idx];
  const canvasOn = gl && mount;
  const sceneStage: SceneStage = step.id === "logo" ? "logo" : "none";
  const label = scrolled && (gl || v2) ? "AI Automation & Software" : step.label;
  const size = small ? 52 : 72;

  return (
    <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="blur-orb blur-orb--cyan animate-drift left-[10%] top-[10%] h-72 w-72" />

      {canvasOn && <div className="absolute inset-0"><HeroScene active={visible} stage={sceneStage} /></div>}

      {/* Static logo until WebGL is ready, or when WebGL is unavailable */}
      {!canvasOn && step.id === "logo" && !v1 && !scrolled && (
        <div className="absolute inset-0 grid place-items-center">
          <TizyMonogram idPrefix="hero" spin className="h-[46%] drop-shadow-[0_24px_32px_rgba(4,21,45,0.25)]" />
        </div>
      )}

      {/* Optional Higgsfield footage */}
      {!scrolled && step.id === "logo" && v1 && <video className="absolute inset-0 h-full w-full rounded-[2rem] object-cover" src={v1} autoPlay loop muted playsInline />}
      {scrolled && v2 && <video className="absolute inset-0 h-full w-full rounded-[2rem] object-cover" src={v2} autoPlay loop muted playsInline />}

      {/* One category of icons at a time */}
      <AnimatePresence mode="wait">
        {!scrolled && step.icons.length > 0 && (
          <motion.div
            key={step.id}
            aria-hidden
            className="absolute inset-0 grid place-items-center"
            initial="in"
            animate="show"
            exit="out"
            variants={{ show: { transition: { staggerChildren: 0.07 } }, out: { opacity: 0, scale: 0.92, transition: { duration: 0.25 } } }}
          >
            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {step.icons.map((k, n) => (
                <motion.div
                  key={k}
                  variants={{
                    in: { opacity: 0, scale: 0.3, y: 14 },
                    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 18 } },
                  }}
                >
                  <Icon3D icon={k} size={size} delay={n * 0.25} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Label + step dots */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2">
        <span key={label} className="glass-card rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-ocean-600">
          {label}
        </span>
        <div className="flex gap-1.5" aria-hidden>
          {steps.map((s, g) => (
            <span key={s.id} className={`h-1.5 rounded-full transition-all ${g === idx && !scrolled ? "w-5 bg-navy-950" : "w-1.5 bg-navy-950/25"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
