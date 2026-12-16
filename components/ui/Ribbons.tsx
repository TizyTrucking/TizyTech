/** Fixed background of sweeping curved ribbons. */
export default function Ribbons() {
  return (
    <svg aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="none">
      <path d="M-100 720 C 300 520, 700 900, 1540 420 L1540 560 C 760 1020, 340 640, -100 860 Z" fill="#CBE3F5" opacity="0.5" />
      <path d="M-100 800 C 380 640, 820 960, 1540 560 L1540 600 C 840 1000, 400 700, -100 840 Z" fill="#0E5A8A" opacity="0.18" />
      <path d="M-100 860 C 420 740, 900 980, 1540 640 L1540 656 C 900 1000, 440 780, -100 872 Z" fill="#04152D" opacity="0.22" />
    </svg>
  );
}
