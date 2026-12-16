import type { CSSProperties } from "react";

export interface GlyphProps { style?: CSSProperties; color?: string; strokeWidth?: number }

const base = (style?: CSSProperties) => ({ viewBox: "0 0 24 24", style, fill: "none" as const, "aria-hidden": true });

export function WhatsAppGlyph({ style, color = "#fff", strokeWidth = 2 }: GlyphProps) {
  return (
    <svg {...base(style)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-4.9A9 9 0 1 1 8 19.4L3 21z" />
      <path d="M9 8.5c0 3.4 2.9 6.4 6.3 6.4l1.4-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z" fill={color} stroke="none" />
    </svg>
  );
}

/** Simple X (Twitter) mark. */
export function XGlyph({ style, color = "#fff", strokeWidth = 2.4 }: GlyphProps) {
  return (
    <svg {...base(style)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
      <path d="M4.5 4.5l15 15" />
      <path d="M19.5 4.5l-6.3 6.8M10.8 12.7L4.5 19.5" />
    </svg>
  );
}

const letter = (text: string, extra?: React.ReactNode) =>
  function LetterGlyph({ style, color = "#fff" }: GlyphProps) {
    return (
      <svg {...base(style)}>
        <text x="12" y={extra ? 15.5 : 17.5} textAnchor="middle" fontSize="19" fontWeight="800" fill={color} fontFamily="Plus Jakarta Sans, Inter, system-ui, sans-serif">
          {text}
        </text>
        {extra}
      </svg>
    );
  };

// Lettermarks (generic stand-ins, not the official logos)
export const AmazonGlyph = letter("a", <path d="M5 19c4 2.4 9 2.4 14-.4M16.5 17.2l2.5 1.4-.4-2.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />);
export const EbayGlyph = letter("e");
export const WalmartGlyph = letter("W");
export const EtsyGlyph = letter("E");

export function RedditGlyph({ style, color = "#fff", strokeWidth = 1.8 }: GlyphProps) {
  return (
    <svg {...base(style)} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="14.2" rx="7.5" ry="5.3" />
      <circle cx="9.3" cy="13.3" r="1" fill={color} stroke="none" />
      <circle cx="14.7" cy="13.3" r="1" fill={color} stroke="none" />
      <path d="M9.6 16.4c1.3.8 3.5.8 4.8 0" />
      <path d="M12 8.9l1-4.2 3.3.8" />
      <circle cx="17.5" cy="5.6" r="1.1" fill={color} stroke="none" />
      <circle cx="4.7" cy="11.7" r="1.3" />
      <circle cx="19.3" cy="11.7" r="1.3" />
    </svg>
  );
}
