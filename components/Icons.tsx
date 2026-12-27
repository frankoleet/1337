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
