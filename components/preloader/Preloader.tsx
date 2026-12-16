"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TizyMonogram from "@/components/brand/TizyMonogram";

type Phase = "mono" | "logo" | "out" | "done";

/** ~2.4s: monogram on frosted blur -> full logo reveal -> curtain dissolve. */
export default function Preloader() {
  const [phase, setPhase] = useState<Phase>("mono");

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("tizy-preloaded") === "1"; } catch { /* storage unavailable */ }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const t1 = setTimeout(() => setPhase("logo"), 1000);
    const t2 = setTimeout(() => setPhase("out"), 1800);
    const t3 = setTimeout(() => {
      setPhase("done");
      document.documentElement.style.overflow = "";
      try { sessionStorage.setItem("tizy-preloaded", "1"); } catch { /* ignore */ }
    }, 2400);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const showLogo = phase === "logo" || phase === "out";

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="preloader"
          aria-hidden
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden"
          style={{ backdropFilter: "blur(26px)", WebkitBackdropFilter: "blur(26px)", background: "rgba(244,249,253,0.82)" }}
          initial={{ opacity: 1, scale: 1, y: 0 }}
          animate={phase === "out" ? { opacity: 0, scale: 1.08, y: -40 } : { opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="blur-orb blur-orb--ocean animate-drift left-[12%] top-[18%] h-80 w-80" />
          <div className="blur-orb animate-drift bottom-[10%] right-[10%] h-96 w-96" style={{ background: "rgba(203,227,245,0.7)", animationDelay: "-5s" }} />

          <div className="relative flex items-center" style={{ perspective: 900 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateX: 40 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, x: showLogo ? -8 : 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <TizyMonogram idPrefix="pre" spin className="h-28 md:h-36" />
            </motion.div>

            <motion.div
              className="relative overflow-hidden"
              initial={{ width: 0 }}
              animate={{ width: showLogo ? "auto" : 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block whitespace-nowrap pl-3 font-heading text-4xl font-extrabold tracking-tightest md:text-5xl">
                <span className="text-navy-950">Tizy</span>
                <span className="text-ocean-600">Tech</span>
              </span>
              {showLogo && (
                <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sweep bg-gradient-to-r from-transparent via-white/80 to-transparent" />
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
