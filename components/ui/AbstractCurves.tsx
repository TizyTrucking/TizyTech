/**
 * Abstract curves + 3D glass backdrop (reference design): pale mist top-left, big steel/navy arcs on the right,
 * translucent glass discs, and a deep navy swoosh in the bottom-left corner.
 * variant "hero": full composition. "soft": no bottom-left navy corner (safe behind left-aligned text/CTAs).
 */
export default function AbstractCurves({ variant = "hero" }: { variant?: "hero" | "soft" }) {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="ac-mist" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EAF3FA" />
          <stop offset="0.55" stopColor="#CFE2F0" />
          <stop offset="1" stopColor="#B9D3E7" />
        </linearGradient>
        <linearGradient id="ac-steel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#648CAD" />
          <stop offset="0.5" stopColor="#305B80" />
          <stop offset="1" stopColor="#0C3456" />
        </linearGradient>
        <linearGradient id="ac-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0C3456" />
          <stop offset="1" stopColor="#04152D" />
        </linearGradient>
        <linearGradient id="ac-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <rect width="1440" height="900" fill="url(#ac-mist)" />

      {/* Large glass discs */}
      <circle cx="930" cy="250" r="300" fill="url(#ac-glass)" stroke="#fff" strokeOpacity="0.45" />
      <circle cx="1080" cy="520" r="230" fill="url(#ac-glass)" stroke="#fff" strokeOpacity="0.35" />

      {/* Right-side steel/navy arcs */}
      <path d="M1440 60 C 1190 110, 990 320, 965 560 C 952 700, 1040 810, 1170 900 L1440 900 Z" fill="url(#ac-steel)" opacity="0.92" />
      <path d="M1440 -20 C 1300 30, 1130 120, 1070 300 C 1010 480, 1085 650, 1255 770 C 1340 800 1400 815 1440 830 Z" fill="#fff" opacity="0.16" />
      <path d="M1440 130 C 1250 170, 1100 330, 1085 520 C 1076 640, 1130 740, 1230 820" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="2" />

      {/* Soft pale sweep across the bottom */}
      <path d="M0 780 C 380 700, 760 900, 1440 700 L1440 900 L0 900 Z" fill="#fff" opacity="0.28" />

      {variant === "hero" && (
        <>
          <path d="M0 640 C 230 680, 420 770, 520 900 L0 900 Z" fill="#648CAD" opacity="0.55" />
          <path d="M0 700 C 200 735, 360 810, 440 900 L0 900 Z" fill="url(#ac-navy)" />
        </>
      )}
    </svg>
  );
}
