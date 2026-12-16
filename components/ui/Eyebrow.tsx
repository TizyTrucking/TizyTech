export default function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] ${
        light ? "bg-white/10 text-cyan-glow ring-1 ring-white/20" : "glass-card text-ocean-600"
      }`}
    >
      {children}
    </span>
  );
}
