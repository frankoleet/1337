import { buildTelegramOrderUrl } from "@/data/artworks";
import type { Artwork } from "@/types/artwork";
import { BrushStroke } from "./BrushStroke";
import { Telegram } from "./Icons";

export function ArtworkCaption({ category, note }: { category: string; note: string }) {
  return (
    <p className="artwork-caption">
      <span>{category}</span>
      {note && (
        <span className="artwork-caption-note">
          <BrushStroke variant="short" />
          {note}
        </span>
      )}
    </p>
  );
}

function orderLabel(artwork: Artwork) {
  if (artwork.type === "digital" || artwork.status === "Продано") return "Заказать похожую работу";
  if (artwork.status === "Забронировано") return "Уточнить наличие";
  return "Забронировать в Telegram";
}

export function ArtworkOrderLink({ artwork, compact = false }: { artwork: Artwork; compact?: boolean }) {
  const label = orderLabel(artwork);
  return (
    <a
      className="artwork-order-link"
      href={buildTelegramOrderUrl(artwork)}
      aria-label={label.includes("Telegram") ? label : `${label} в Telegram`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{compact ? "Заказать похожую" : label}</span>
      <Telegram />
    </a>
  );
}
