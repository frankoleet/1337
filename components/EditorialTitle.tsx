import type { ReactNode } from "react";
import { BrushStroke } from "./BrushStroke";

type EditorialTitleProps = {
  title: string;
  titleLines?: [string, string];
  singleItalic?: boolean;
  as?: "h1" | "h2";
  /** Compact variant for artwork detail page and mobile */
  variant?: "hero" | "detail";
  showFlick?: boolean;
  aside?: ReactNode;
  className?: string;
};

function splitLines(title: string, custom?: [string, string]): [string, string] | [string] {
  if (custom) return custom;
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title];
  if (words.length === 2) return [words[0], words[1]];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

/**
 * Computes a length tier so long Cyrillic titles scale gracefully without clipping or awkward wrapping.
 */
function getLengthTier(lines: [string, string] | [string]): "short" | "medium" | "long" {
  const longest = Math.max(...lines.map((l) => l.length));
  if (longest >= 11) return "long";
  if (longest >= 8) return "medium";
  return "short";
}

export function EditorialTitle({
  title,
  titleLines,
  singleItalic = false,
  as: Tag = "h1",
  variant = "hero",
  showFlick = true,
  aside,
  className = "",
}: EditorialTitleProps) {
  if (singleItalic) {
    const tier = getLengthTier([title]);
    return (
      <Tag
        className={`editorial-title editorial-title--${variant} editorial-title--${tier} editorial-title--single ${tier === "long" ? "et-wide" : ""} ${aside ? "et-has-aside" : ""} ${className}`}
      >
        <span className="et-line et-italic et-italic-single">
          {aside && (
            <span className="et-aside et-aside--single" aria-hidden="true">
              {aside}
            </span>
          )}
          {title}
          {showFlick && <BrushStroke variant="flick" className="et-flick" draw />}
        </span>
      </Tag>
    );
  }

  const lines = splitLines(title, titleLines);
  const tier = getLengthTier(lines);

  return (
    <Tag
      className={`editorial-title editorial-title--${variant} editorial-title--${tier} ${aside ? "et-has-aside" : ""} ${className}`}
    >
      <span className="et-line et-regular">
        {aside && (
          <span
            className={`et-aside ${lines[1] ? "et-aside--first" : "et-aside--single"}`}
            aria-hidden="true"
          >
            {aside}
          </span>
        )}
        {lines[0]}
        {!lines[1] && showFlick && <BrushStroke variant="flick" className="et-flick" draw />}
      </span>{" "}
      {lines[1] && (
        <span className="et-line et-italic">
          {lines[1]}
          {showFlick && <BrushStroke variant="flick" className="et-flick" draw />}
        </span>
      )}
    </Tag>
  );
}
