"use client";

import Icon3D from "./Icon3D";
import type { IconKey } from "./registry";

const slots = [
  { top: "42%", left: "38%", size: 120 },
  { top: "6%", left: "56%", size: 84 },
  { top: "14%", left: "8%", size: 76 },
  { top: "68%", left: "6%", size: 80 },
  { top: "72%", left: "62%", size: 88 },
  { top: "4%", left: "30%", size: 60 },
  { top: "46%", left: "78%", size: 68 },
  { top: "84%", left: "36%", size: 58 },
];

/** Floating cluster of glossy 3D icons for service heroes. */
export default function IconCluster({ icons }: { icons: IconKey[] }) {
  return (
    <div className="relative mx-auto h-[340px] w-full max-w-[460px] md:h-[420px]">
      <div className="blur-orb blur-orb--cyan animate-drift left-1/4 top-1/4 h-64 w-64" />
      <div className="blur-orb blur-orb--ocean animate-drift right-0 bottom-0 h-56 w-56" />
      {icons.slice(0, slots.length).map((key, i) => (
        <div key={key + i} className="absolute" style={{ top: slots[i].top, left: slots[i].left }}>
          <Icon3D icon={key} size={slots[i].size} delay={i * 0.35} />
        </div>
      ))}
    </div>
  );
}
