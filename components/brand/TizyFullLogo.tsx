import TizyMonogram from "./TizyMonogram";

interface Props {
  className?: string;
  idPrefix?: string;
  /** Use light text for dark backgrounds. */
  invert?: boolean;
}

export default function TizyFullLogo({ className = "", idPrefix = "logo", invert = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <TizyMonogram idPrefix={idPrefix} className="h-11 shrink-0" />
      <span id={`${idPrefix}-wordmark`} className="font-heading text-2xl font-extrabold leading-none tracking-tightest">
        <span id={`${idPrefix}-word-tizy`} className={invert ? "text-white" : "text-navy-950"}>Tizy</span>
        <span id={`${idPrefix}-word-tech`} className={invert ? "text-cyan-glow" : "text-ocean-600"}>Tech</span>
      </span>
    </span>
  );
}
