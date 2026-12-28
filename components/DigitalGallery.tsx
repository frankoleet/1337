"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { captureCover } from "./albumTransition";
import { AlbumImage } from "./AlbumImage";
import { useAlbum } from "./useAlbum";
import { digitalCategories, type Artwork, type DigitalCategory } from "@/types/artwork";
import { SITE, buildTelegramOrderUrl } from "@/data/artworks";
import { BrushStroke } from "./BrushStroke";
import { DirectionSwitch } from "./DirectionSwitch";
import { EditorialTitle } from "./EditorialTitle";
import { Arrow } from "./Icons";
import { PencilSketch } from "./PencilSketch";
import { useSwipe } from "./useSwipe";

type DigitalGalleryProps = {
  items: Artwork[];
  initialCategory?: string;
};

type FilterValue = "Все" | DigitalCategory;

export function DigitalGallery({ items, initialCategory }: DigitalGalleryProps) {
  const validInitial: FilterValue =
    initialCategory && (digitalCategories as readonly string[]).includes(initialCategory)
      ? (initialCategory as DigitalCategory)
      : "Все";

  const [category, setCategory] = useState<FilterValue>(validInitial);
  const spotlightPool = useMemo(() => {
    const featured = items.filter((item) => item.featured);
    return featured.length ? featured : items.slice(0, 4);
  }, [items]);
  const { index: spotIndex, select: setSpotIndex, move: moveSpot } = useAlbum(spotlightPool);
  const spotCurrent = spotlightPool[spotIndex];
  const swipe = useSwipe<HTMLDivElement>(moveSpot, spotlightPool.length > 1);

  const filtered =
    category === "Все" ? items : items.filter((item) => item.category === category);

  const availableCategories = digitalCategories.filter((cat) =>
    items.some((item) => item.category === cat),
  );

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
            <Arrow direction="up-right" />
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
              style={{ "--current-ar": spotCurrent.gallery[0].width / spotCurrent.gallery[0].height } as React.CSSProperties}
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

              <div className="stage-nav-controls">
                <button
                  type="button"
                  className="stage-arrow-btn"
                  onClick={() => moveSpot(-1)}
                  aria-label="Предыдущая иллюстрация"
                >
                  <Arrow direction="left" />
                </button>
                <span className="stage-counter" aria-live="polite">
                  {String(spotIndex + 1).padStart(2, "0")} /{" "}
                  {String(spotlightPool.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="stage-arrow-btn"
                  onClick={() => moveSpot(1)}
                  aria-label="Следующая иллюстрация"
                >
                  <Arrow direction="right" />
                </button>
              </div>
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
                />
              </div>
              <div className="stage-sketch sketch-stylus">
                <PencilSketch sketch="stylus" animate />
              </div>
            </div>

            <p key={`meta-${spotCurrent.slug}`} className="stage-meta">
              <span>Пример заказа</span>
              <span className="stage-meta-dot" aria-hidden="true">·</span>
              <span>{spotCurrent.category}</span>
            </p>

            <div className="stage-mobile-rule" aria-hidden="true" />

            <div key={`buy-${spotCurrent.slug}`} className="stage-buy-row digital-buy-row">
              <a
                href={buildTelegramOrderUrl(spotCurrent)}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-underline-link"
              >
                <span>Заказать похожую</span>
                <Arrow direction="up-right" />
                <BrushStroke variant="underline" className="link-brush" />
              </a>

              <Link href={`/artwork/${spotCurrent.slug}`} className="stage-detail-link" onClick={captureCover}>
                <span className="stage-detail-text">
                  <span>Подробнее</span>
                  <Arrow direction="right" className="stage-detail-arrow" />
                </span>
                <span className="stage-detail-rule" aria-hidden="true" />
                <BrushStroke variant="underline" className="stage-detail-brush" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Complete digital portfolio gallery — unframed, editorial artbook masonry */}
      <section className="shell digital-catalog" id="portfolio" aria-labelledby="digital-catalog-title">
        <div className="digital-catalog-head">
          <div>
            <h2 id="digital-catalog-title" className="section-serif-title">
              Архив <em>цифровых работ</em>
            </h2>
            <p className="digital-delivery-note">
              Цифровые иллюстрации создаются на заказ и передаются в электронном формате.
            </p>
          </div>

          <div className="category-tabs" role="tablist" aria-label="Категории цифровых работ">
            {(["Все", ...availableCategories] as FilterValue[]).map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`cat-tab ${active ? "is-active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  <span>{cat}</span>
                  <BrushStroke variant="short" className="cat-brush" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="digital-masonry">
          {filtered.map((item, idx) => (
            <Link
              key={item.id}
              id={item.slug}
              href={`/artwork/${item.slug}`}
              className="digital-item"
            >
              <div className="digital-item-media">
                <Image
                  src={item.image}
                  alt={item.gallery[0].alt}
                  width={item.gallery[0].width}
                  height={item.gallery[0].height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading={idx < 3 ? "eager" : "lazy"}
                  className="digital-item-img"
                />
              </div>
              <div className="digital-item-caption">
                <h3 className="digital-item-title">{item.title}</h3>
                <span className="digital-item-meta">
                  {item.category} · на заказ
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="digital-catalog-foot">
          <a
            href={SITE.telegramChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-underline-link"
          >
            <span>Больше работ в Telegram ({SITE.channelHandle})</span>
            <Arrow direction="up-right" />
            <BrushStroke variant="underline" className="link-brush" />
          </a>
        </div>
      </section>
    </div>
  );
}
