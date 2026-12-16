/** Ambient drifting blur orbs. Hidden on coarse pointers via globals.css. */
export default function BlurOrbs() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="blur-orb blur-orb--cyan animate-drift -left-24 top-10 h-[420px] w-[420px]" />
      <div className="blur-orb blur-orb--ocean animate-drift right-[-6rem] top-1/3 h-[480px] w-[480px]" style={{ animationDelay: "-6s" }} />
    </div>
  );
}
