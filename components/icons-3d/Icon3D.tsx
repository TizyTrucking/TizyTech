"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { iconRegistry, type IconKey } from "./registry";

interface Props {
  icon: IconKey;
  size?: number;
  className?: string;
  delay?: number;
  float?: boolean;
}

/** Glossy clay-style rounded-square icon: layered gradients, specular highlight, drop shadow,
 *  idle bobbing, and mouse-tilt parallax (fine pointers only). */
export default function Icon3D({ icon, size = 64, className = "", delay = 0, float = true }: Props) {
  const { Icon, from, to } = iconRegistry[icon];
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [fine, setFine] = useState(false);

  useEffect(() => {
    setFine(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (!fine || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: -py * 22, y: px * 22 });
  };

  return (
    <motion.div
      className={`inline-block ${className}`}
      animate={float ? { y: [0, -6, 0] } : undefined}
      transition={float ? { duration: 3.4 + (delay % 1.4), repeat: Infinity, ease: "easeInOut", delay } : undefined}
      style={{ perspective: 600 }}
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        aria-hidden
        className="relative grid place-items-center transition-transform duration-200 ease-out"
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.3,
          background: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`,
          boxShadow: `0 ${size * 0.22}px ${size * 0.4}px -${size * 0.1}px ${to}88, inset 0 -${size * 0.07}px ${size * 0.12}px rgba(0,0,0,0.22), inset 0 ${size * 0.05}px ${size * 0.08}px rgba(255,255,255,0.65)`,
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <span
          className="pointer-events-none absolute inset-x-[10%] top-[6%] h-[38%] rounded-[999px]"
          style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))" }}
        />
        <Icon
          style={{ width: size * 0.5, height: size * 0.5, transform: "translateZ(18px)", filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))" }}
          color="#fff"
          strokeWidth={2.2}
        />
      </div>
    </motion.div>
  );
}
