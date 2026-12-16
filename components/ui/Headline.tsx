import { createElement, Fragment } from "react";

interface Props {
  text: string; // use **word** for the gradient power word
  as?: "h1" | "h2" | "h3";
  className?: string;
  light?: boolean;
}

/** Renders copy with **accent** segments in the brand gradient. */
export default function Headline({ text, as = "h2", className = "", light = false }: Props) {
  const parts = text.split("**");
  return createElement(
    as,
    { className: `${light ? "text-white" : "text-navy-950"} ${className}` },
    parts.map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} className={light ? "text-cyan-glow" : "text-gradient-brand"}>{part}</span>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    ),
  );
}
