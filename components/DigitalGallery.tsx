"use client";

import { UnifiedCatalog } from "./UnifiedCatalog";
import Link from "next/link";
import { useMemo } from "react";
import { captureCover } from "./albumTransition";
import { AlbumImage } from "./AlbumImage";
import { ArtworkCaption, ArtworkOrderLink } from "./ArtworkInfo";
import { useAlbum } from "./useAlbum";
import type { Artwork } from "@/types/artwork";
import { SITE } from "@/data/artworks";
import { BrushStroke } from "./BrushStroke";
import { DirectionSwitch } from "./DirectionSwitch";
import { EditorialTitle } from "./EditorialTitle";
import { Arrow, Telegram } from "./Icons";
import { PencilSketch } from "./PencilSketch";
import { StageControls } from "./StageControls";
import { useSwipe } from "./useSwipe";

type DigitalGalleryProps = {
  items: Artwork[];
};

export function DigitalGallery({ items }: DigitalGalleryProps) {
  const spotlightPool = useMemo(() => {
    const featured = items.filter((item) => item.featured);
    return featured.length ? featured : items.slice(0, 4);
  }, [items]);
  const { index: spotIndex, select: setSpotIndex, move: moveSpot } = useAlbum(spotlightPool);
  const spotCurrent = spotlightPool[spotIndex];
  const swipe = useSwipe<HTMLDivElement>(moveSpot, spotlightPool.length > 1);

  if (items.length === 0) {
    return (
      <section className="digital-empty shell">
        <DirectionSwitch active="digital" />
        <div className="digital-empty-body">
          <PencilSketch sketch="stylus" className="digital-empty-sketch" />
          <EditorialTitle title="Цифровое искусство" titleLines={["Цифровое", "искусство"]} />
          <p className="editorial-lead">
            Иллюстрации готовятся к публикации на сайте. Актуальные работы можно посмотреть в портфолио художника в Telegram.
          </p>
          <a
            href={SITE.telegramChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-underline-link"
          >
            <span>Открыть портфолио в Telegram</span>
            <Telegram />
            <BrushStroke variant="underline" className="link-brush" />
          </a>
        </div>
      </section>
    );
  }

  return (
    <div className="digital-page">
      {/* Editorial Spotlight matching the painting album rhythm, frameless digital display */}
      <section className="stage-section digital-stage" aria-label="Избранные цифровые работы">
        <DirectionSwitch active="digital" className="stage-directions" />
        <div className="shell stage-grid digital-stage-grid">
          <div className="stage-art-col" {...swipe}>
            <Link
              href={`/artwork/${spotCurrent.slug}`}
              className="stage-art-link"
              onClick={captureCover}
              aria-label={`Открыть иллюстрацию «${spotCurrent.title}»`}
            >
              <AlbumImage frames={spotlightPool.map((art) => art.gallery[0])} index={spotIndex} />
            </Link>
          </div>

          <div className="stage-info-col">
            {/* Digital brush stroke selector */}
            <div className="stage-palette-row digital-palette-row">
              <div className="digital-strokes" role="tablist" aria-label="Избранные иллюстрации">
                {spotlightPool.map((item, idx) => {
                  const active = idx === spotIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`${item.title} (${idx + 1} из ${spotlightPool.length})`}
                      className={`dig-stroke-btn ${active ? "is-active" : ""}`}
                      onClick={() => setSpotIndex(idx)}
                      title={item.title}
                    >
                      <svg aria-hidden="true" viewBox="0 0 68 24" className="dig-stroke-svg" fill="none">
                        <path
                          d={
                            idx % 2 === 0
                              ? "M4 16 C18 6 44 5 64 11"
                              : "M4 11 C22 18 46 15 64 8"
                          }
                          stroke={item.paletteColor}
                          strokeWidth="10.5"
                          strokeLinecap="round"
                        />
                        <path
                          d={
                            idx % 2 === 0
                              ? "M9 15 C24 8 44 7 59 11"
                              : "M9 12 C24 16 44 13 59 9"
                          }
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      {active && <span className="dig-stroke-underline" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>

              <StageControls index={spotIndex} total={spotlightPool.length} move={moveSpot} digital />
            </div>

            <div key={`dig-title-${spotCurrent.slug}`} className={`stage-title-block title-${spotCurrent.slug}`}>
              <div className="stage-title-wrap">
                <EditorialTitle
                  title={spotCurrent.title}
                  titleLines={spotCurrent.titleLines}
                  singleItalic={spotCurrent.singleItalic}
                  as="h1"
                  variant="hero"
                  showFlick
                  aside={
                    spotCurrent.sketch ? (
                      <PencilSketch sketch={spotCurrent.sketch} animate />
                    ) : undefined
                  }
                />
              </div>
            </div>

            <ArtworkCaption key={spotCurrent.slug} category={spotCurrent.category} note="Пример заказа" />

            <div className="digital-buy-row">
              <ArtworkOrderLink artwork={spotCurrent} compact />

              <Link href={`/artwork/${spotCurrent.slug}`} className="stage-detail-link" onClick={captureCover}>
                <span>Подробнее</span>
                <Arrow direction="right" className="stage-detail-arrow" />
                <BrushStroke variant="underline" className="stage-detail-brush" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <UnifiedCatalog digital={items} digitalOnly />
    </div>
  );
}
