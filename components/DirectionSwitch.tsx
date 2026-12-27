import Link from "next/link";
import { BrushStroke } from "./BrushStroke";

type DirectionSwitchProps = {
  active?: "painting" | "digital";
  className?: string;
};

/** Clear editorial switcher separating ready-to-buy original paintings from made-to-order digital art */
export function DirectionSwitch({ active, className = "" }: DirectionSwitchProps) {
  return (
    <div role="group" className={`direction-switch ${className}`} aria-label="Направление творчества">
      <Link
        href="/painting"
        className={`dir-tab ${active === "painting" ? "is-active" : ""}`}
        aria-current={active === "painting" ? "page" : undefined}
      >
        <span className="dir-tab-title">Живопись</span>
        <BrushStroke variant="underline" className="dir-brush" />
      </Link>

      <span className="dir-sep" aria-hidden="true" />

      <Link
        href="/digital"
        className={`dir-tab ${active === "digital" ? "is-active" : ""}`}
        aria-current={active === "digital" ? "page" : undefined}
      >
        <span className="dir-tab-title">Цифровое искусство</span>
        <BrushStroke variant="underline" className="dir-brush" />
      </Link>
    </div>
  );
}
