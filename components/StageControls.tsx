import Link from "next/link";
import { Arrow } from "./Icons";

export function StageControls({ index, total, move, digital = false }: {
  index: number;
  total: number;
  move: (delta: number) => void;
  digital?: boolean;
}) {
  return (
    <div className="stage-nav-controls">
      <Link className="stage-index-link" href={digital ? "#portfolio" : "/work?category=Живопись"}>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.3">
          <path d="M1 1h6v6H1zM11 1h6v6h-6zM1 11h6v6H1zM11 11h6v6h-6z"/>
        </svg>
        {digital ? "Все иллюстрации" : "Все картины"}
      </Link>
      <button type="button" className="stage-arrow-btn" onClick={() => move(-1)}
        aria-label={digital ? "Предыдущая иллюстрация" : "Предыдущая картина"}>
        <Arrow direction="left" />
      </button>
      <span className="stage-counter" aria-live="polite" aria-atomic="true">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <button type="button" className="stage-arrow-btn" onClick={() => move(1)}
        aria-label={digital ? "Следующая иллюстрация" : "Следующая картина"}>
        <Arrow direction="right" />
      </button>
    </div>
  );
}
