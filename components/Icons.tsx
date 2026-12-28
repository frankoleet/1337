import type { CSSProperties } from "react";

export function Arrow({
  direction = "right",
  className = "",
  style,
}: {
  direction?: "left" | "right" | "up" | "down" | "up-right";
  className?: string;
  style?: CSSProperties;
}) {
  if (direction === "up-right") {
    return (
      <svg
        aria-hidden="true"
        className={`arrow arrow-up-right ${className}`}
        style={style}
        width="16"
        height="16"
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 16 16 2M2.4 2H16v13.6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={`arrow arrow-${direction} ${className}`}
      style={style}
      width="26"
      height="14"
      viewBox="0 0 28 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 7h25M20 1l6.5 6L20 13" />
    </svg>
  );
}

export function Telegram({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`icon-tg ${className}`}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M21.8 3.2c-.4-.3-1-.2-1.7 0L2.4 10.1c-1.6.7-1.5 1.6-.3 2l4.5 1.4 10.6-6.7c.5-.3.9 0 .5.4l-8.5 7.7-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.1 4.7 3.5c1 .6 1.7.3 2-.9L22 5.1c.2-1 .1-1.6-.2-1.9Z" />
    </svg>
  );
}

export function DigitalIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`dir-icon dir-icon-digital ${className}`}
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10.5 3.6H4A1.5 1.5 0 0 0 2.5 5.1v7.4A1.5 1.5 0 0 0 4 14h12a1.5 1.5 0 0 0 1.5-1.5V9.6" />
      <path d="M10 14v2.9M6.9 16.9h6.2" />
      <path d="m10.1 10.1 6.7-6.7a1.15 1.15 0 0 1 1.63 1.63l-6.7 6.7-2.25.62.62-2.25Z" />
    </svg>
  );
}

export function PaintingIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`dir-icon dir-icon-painting ${className}`}
      width="18"
      height="18"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M10 2.6C5.65 2.6 2.5 5.85 2.5 9.95c0 4.1 3.15 7.45 7.5 7.45 1.25 0 2.1-.68 2.1-1.72 0-.55-.2-.96-.48-1.32-.28-.35-.44-.66-.44-1.08 0-.86.72-1.48 1.68-1.48h1.76c1.66 0 2.88-1.16 2.88-3.02 0-3.48-3.36-6.18-7.5-6.18Z" />
      <circle cx="6.55" cy="8.2" r="1.05" fill="currentColor" stroke="none" className="dir-palette-accent" />
      <circle cx="10.2" cy="6.25" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="13.7" cy="8.15" r="1.05" fill="currentColor" stroke="none" />
      <circle cx="7.45" cy="12.7" r="1.3" />
    </svg>
  );
}
