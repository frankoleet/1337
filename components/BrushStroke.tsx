import { useId } from "react";

type BrushVariant = "underline" | "flick" | "short";

type BrushStrokeProps = {
  variant?: BrushVariant;
  className?: string;
  color?: string;
  draw?: boolean;
};

/**
 * Organic rough-edged oil-paint / dry-brush stroke in #D83B1D.
 * Used for active navigation underlines, title accents, direction switcher, and thumbnail marks.
 */
export function BrushStroke({
  variant = "underline",
  className = "",
  color,
  draw = false,
}: BrushStrokeProps) {
  const filterId = useId();

  if (variant === "flick") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 112 36"
        fill="none"
        className={`brush-stroke brush-flick ${draw ? "is-drawing" : ""} ${className}`}
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={filterId} x="-6%" y="-20%" width="112%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.09 0.25" numOctaves="2" seed="7" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="3.1" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <path
          d="M3 29 C27 17 75 0 109 5 L90 6 96 7 Q60 10 3 36Z"
          fill={color ?? "var(--accent)"}
          filter={`url(#${filterId})`}
        />
        <path
          d="M5 30 Q55 5 101 5"
          stroke={color ?? "var(--accent)"}
          strokeWidth="3.6"
          strokeLinecap="round"
          pathLength="1"
          className="brush-stroke-path"
          filter={`url(#${filterId})`}
        />
      </svg>
    );
  }

  if (variant === "short") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 80 12"
        fill="none"
        className={`brush-stroke brush-short ${draw ? "is-drawing" : ""} ${className}`}
        preserveAspectRatio="none"
      >
        <defs>
          <filter id={filterId} x="-4%" y="-40%" width="108%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.11 0.35" numOctaves="2" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <path
          d="M3 8.5 C24 4.5 54 4.2 77 6.2"
          stroke={color ?? "var(--accent)"}
          strokeWidth="3.4"
          strokeLinecap="round"
          pathLength="1"
          className="brush-stroke-path"
          filter={`url(#${filterId})`}
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 14"
      fill="none"
      className={`brush-stroke brush-underline ${draw ? "is-drawing" : ""} ${className}`}
      preserveAspectRatio="none"
    >
      <defs>
        <filter id={filterId} x="-4%" y="-40%" width="108%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08 0.32" numOctaves="2" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <path
        d="M3 12 Q53 2 117 5.4"
        stroke={color ?? "var(--accent)"}
        strokeWidth="3.5"
        strokeLinecap="round"
        pathLength="1"
        className="brush-stroke-path"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}

/** Hand-drawn graphite oval ring that draws itself around the active oil paint swatch */
export function SwatchPencilRing({ className = "" }: { className?: string }) {
  const filterId = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 112 96"
      fill="none"
      className={`swatch-ring ${className}`}
    >
      <defs>
        <filter id={filterId} x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.3" />
        </filter>
      </defs>
      <g filter={`url(#${filterId})`}>
        <path
          className="swatch-ring-stroke swatch-ring-main"
          pathLength="1"
          d="M78 13 C48 4 12 22 7 50 C3 74 26 91 57 88 C88 85 108 61 105 36 C102 18 82 8 54 11"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          className="swatch-ring-stroke swatch-ring-ghost"
          pathLength="1"
          d="M66 11 C34 7 9 29 9 54 C9 79 34 90 65 86 C92 82 106 60 102 38"
          stroke="currentColor"
          strokeWidth=".96"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
