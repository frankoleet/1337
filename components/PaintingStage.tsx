"use client";

import Image from "next/image";
import Link from "next/link";
import { captureCover } from "./albumTransition";
import { AlbumImage } from "./AlbumImage";
import { useAlbum } from "./useAlbum";
import type { Artwork } from "@/types/artwork";
import { formatDimensions, formatPrice } from "@/data/artworks";
import { BrushStroke, SwatchPencilRing } from "./BrushStroke";
import { DirectionSwitch } from "./DirectionSwitch";
import { EditorialTitle } from "./EditorialTitle";
import { Arrow } from "./Icons";
import { PencilSketch } from "./PencilSketch";
import { useSwipe } from "./useSwipe";

type PaintingStageProps = {
  items: Artwork[];
  initialSlug?: string;
};

export function PaintingStage({ items, initialSlug }: PaintingStageProps) {
  const { index: activeIndex, select: goTo, move } = useAlbum(items, initialSlug);
  const total = items.length;
  const current = items[activeIndex];
  const swipe = useSwipe<HTMLDivElement>(move, total > 1);
  const dimensions = formatDimensions(current);
  const priceText = formatPrice(current.price, current.currency);
  const counterText = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const detailHref = `/artwork/${current.slug}`;
  const showStatus = current.status && current.status !== "В наличии";
  const metaParts = [
    current.technique,
    dimensions,
    current.year,
  ].filter(Boolean);

  return (
    <section
      className="stage-section"
      aria-label="Галерея живописи"
    >
      <DirectionSwitch active="painting" className="stage-directions" />
      <div className="shell stage-grid">
        {/* LEFT COLUMN — Uncropped original painting with real wooden frame preserved */}
        <div className="stage-art-col" {...swipe}>
          <Link
            href={detailHref}
            className="stage-art-link"
            style={{ "--current-ar": current.gallery[0].width / current.gallery[0].height } as React.CSSProperties}
            onClick={captureCover}
            aria-label={`Открыть картину «${current.title}»`}
          >
            <AlbumImage frames={items.map((art) => art.gallery[0])} index={activeIndex} />
          </Link>
        </div>

        {/* RIGHT COLUMN — Editorial metadata, pencil sketch, title, price, interactive impasto palette */}
        <div className="stage-info-col">
          {/* Palette block — rendered directly beneath painting on mobile via CSS order */}
          <div className="stage-palette-row">
            <div className="stage-swatches-wrap">
              <div className="palette-hint" aria-hidden="true">
                <Image
                  src="/assets/swatches/po-cvetu.png"
                  alt=""
                  width={272}
                  height={129}
                  unoptimized
                  className="palette-hint-img"
                />
              </div>

              <div
                className={`stage-swatches ${total > 6 ? "is-scrollable" : ""}`}
                role="tablist"
                aria-label="Выбор картины по цвету"
              >
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${item.title} (${idx + 1} из ${total})`}
                      className={`swatch-btn ${isActive ? "is-active" : ""}`}
                      onClick={() => goTo(idx)}
                      title={item.title}
                    >
                      {item.paintSwatch ? (
                        <Image
                          src={item.paintSwatch}
                          alt=""
                          width={76}
                          height={66}
                          unoptimized
                          className="swatch-img"
                        />
                      ) : (
                        <span
                          className="swatch-fallback"
                          style={{ backgroundColor: item.paletteColor }}
                        />
                      )}
                      {isActive && (
                        <SwatchPencilRing
                          className="swatch-active-ring"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="stage-nav-controls">
              <button
                type="button"
                className="stage-arrow-btn"
                onClick={() => move(-1)}
                aria-label="Предыдущая картина"
              >
                <Arrow direction="left" />
              </button>
              <span className="stage-counter" aria-live="polite">
                {counterText}
              </span>
              <button
                type="button"
                className="stage-arrow-btn"
                onClick={() => move(1)}
                aria-label="Следующая картина"
              >
                <Arrow direction="right" />
              </button>
            </div>
          </div>

          {/* The same SVG sits above the title on desktop and beside it on mobile. */}
          <div
            key={`title-${current.slug}`}
            className={`stage-title-block title-${current.sketch}`}
          >
            <div className="stage-title-wrap">
              <EditorialTitle
                title={current.title}
                titleLines={current.titleLines}
                singleItalic={current.singleItalic}
                as="h1"
                variant="hero"
                showFlick
              />
            </div>

            {current.sketch && (
              <div className={`stage-sketch sketch-${current.sketch}`}>
                <PencilSketch sketch={current.sketch} animate />
              </div>
            )}
          </div>

          {/* Technique · Size · Year */}
          <p
            key={`meta-${current.slug}`}
            className="stage-meta"
          >
            {metaParts.map((part, i) => (
              <span key={i} className="stage-meta-item">
                {i > 0 && (
                  <span className="stage-meta-dot" aria-hidden="true">
                    ·
                  </span>
                )}
                {part}
              </span>
            ))}
          </p>

          <div className="stage-mobile-rule" aria-hidden="true" />

          {/* Price, availability & "О картине →" */}
          <div
            key={`buy-${current.slug}`}
            className="stage-buy-row"
          >
            <div className="stage-price-group">
              {priceText && <p className="stage-price">{priceText}</p>}
              {showStatus && (
                <span className="stage-availability">
                  <span className="stage-avail-dot" style={{ backgroundColor: current.paletteColor }} aria-hidden="true" />
                  {current.status}
                </span>
              )}
            </div>

            <Link href={detailHref} className="stage-detail-link" onClick={captureCover}>
              <span className="stage-detail-text">
                <span>О картине</span>
                <Arrow direction="right" className="stage-detail-arrow" />
              </span>
              <span className="stage-detail-rule" aria-hidden="true" />
              <BrushStroke variant="underline" className="stage-detail-brush" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
