import type { CSSProperties, ReactNode } from "react";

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

export function Telegram() {
  return (
    <svg
      className="icon-tg"
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.08 9.04 17.6 2.64c.56-.23.97.1.84.76l-2.91 13.4c-.12.52-.46.7-.91.38l-6-4.43 5.9-5.63-8.32 4.2-4.11-1.3c-.62-.2-.59-.75-.01-.98Z" />
      <path d="m6.2 11.32 1.56 5.3 2.95-2.3" />
    </svg>
  );
}

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function FileImageIcon() {
  return (
    <LineIcon>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Zm0 0v6h6" />
      <circle cx="9" cy="11" r="1.2" />
      <path d="m4 19 4-4 2 2 5-5 5 5" />
    </LineIcon>
  );
}

export function ShareIcon() {
  return (
    <LineIcon>
      <path d="M12 15V2m-5 5 5-5 5 5M8 10H5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-3" />
    </LineIcon>
  );
}

export function LinkIcon() {
  return (
    <LineIcon>
      <path d="m10 7 3-3a5 5 0 0 1 7 7l-3 3M7 10l-3 3a5 5 0 0 0 7 7l3-3M8.5 15.5l7-7" />
    </LineIcon>
  );
}

export function CheckIcon() {
  return <LineIcon><path d="m4 12 5 5L20 6" /></LineIcon>;
}

export function GridIcon() {
  return (
    <LineIcon>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </LineIcon>
  );
}

export function PortraitIcon() {
  return (
    <LineIcon>
      <ellipse cx="12" cy="7.5" rx="4.2" ry="4.8" />
      <path d="M3.5 21c.4-4.2 3.7-6.2 8.5-6.2s8.1 2 8.5 6.2" />
    </LineIcon>
  );
}

export function MaskIcon() {
  return (
    <LineIcon>
      <path d="M3.5 4.5q8.5 3.5 17 0v5C20.5 16 15 21 12 21S3.5 16 3.5 9.5z" />
      <path d="M7 11q1.25-1.5 2.5 0m5 0q1.25-1.5 2.5 0m-7.5 4q2.5 2.6 5 0" />
    </LineIcon>
  );
}

export function LandscapeIcon() {
  return (
    <LineIcon>
      <rect x="2.5" y="4" width="19" height="16" rx="2" />
      <circle cx="8" cy="9.5" r="1.6" />
      <path d="m3 18 4.5-4.5 3 3 6-6 5 5" />
    </LineIcon>
  );
}

export function PencilIcon() {
  return (
    <LineIcon>
      <path d="M3 20.8 4.3 16 16.7 3.6a1.8 1.8 0 0 1 2.5 0l1.2 1.2a1.8 1.8 0 0 1 0 2.5L8 19.7 3 20.8ZM14.7 5.7l3.6 3.6M4.3 16 8 19.7M12 21q4.5-1.4 9-.4" />
    </LineIcon>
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
