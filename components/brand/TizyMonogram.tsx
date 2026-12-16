import type { CSSProperties } from "react";

interface Props {
  className?: string;
  style?: CSSProperties;
  /** Unique prefix for element IDs so several logos can live on one page. */
  idPrefix?: string;
  /** Gentle 3D tilt on the ribbon + pulsing code brackets (CSS only). */
  spin?: boolean;
}

/**
 * Tizy Tech "Z" ribbon mark, built from the supplied logo as 3 stacked, pixel-aligned layers
 * so GSAP/Framer can animate them independently:
 *   #{p}-mark-main (ribbon + arrow), #{p}-bracket-left, #{p}-bracket-right
 * Source: public/brand/tizy-mark*.png, public/brand/tizy-bracket-*.png
 */
export default function TizyMonogram({ idPrefix = "tt", spin = false, className = "", style }: Props) {
  const p = idPrefix;
  const layer = "absolute inset-0 h-full w-full select-none object-contain";
  return (
    <span
      role="img"
      aria-label="Tizy Tech logo mark"
      className={`relative inline-block aspect-[960/1066] ${className}`}
      style={{ perspective: 700, ...style }}
    >
      {/* eslint-disable @next/next/no-img-element */}
      <img id={`${p}-mark-main`} src="/brand/tizy-mark-main.png" alt="" draggable={false} className={`${layer} ${spin ? "animate-mark-tilt" : ""}`} />
      <img id={`${p}-bracket-left`} src="/brand/tizy-bracket-left.png" alt="" draggable={false} className={`${layer} ${spin ? "animate-bracket" : ""}`} />
      <img id={`${p}-bracket-right`} src="/brand/tizy-bracket-right.png" alt="" draggable={false} className={`${layer} ${spin ? "animate-bracket" : ""}`} style={{ animationDelay: "-0.8s" }} />
    </span>
  );
}
