"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { digitalCategories, type Artwork, type DigitalCategory } from "@/types/artwork";
import { formatDimensions, formatPrice, SITE } from "@/data/artworks";
import { BrushStroke } from "./BrushStroke";
import { Arrow, GridIcon, LandscapeIcon, MaskIcon, PaintingIcon, PencilIcon, PortraitIcon, Telegram } from "./Icons";
import { SaveWork, useFavorites } from "./Favorites";

type CatalogTab = "Все" | DigitalCategory | "Живопись";

const tabIcons = {
  Все: <GridIcon />,
  Портреты: <PortraitIcon />,
  Персонажи: <MaskIcon />,
  Иллюстрации: <LandscapeIcon />,
  Скетчи: <PencilIcon />,
  Живопись: <PaintingIcon />,
};

type CatalogProps = {
  paintings?: Artwork[];
  digital: Artwork[];
  initialFilter?: string;
  digitalOnly?: boolean;
};

export function UnifiedCatalog(props: CatalogProps) {
  return (
    <Suspense fallback={<CatalogView {...props} />}>
      <CatalogFromUrl {...props} />
    </Suspense>
  );
}

function CatalogFromUrl(props: CatalogProps) {
  const params = useSearchParams();
  return <CatalogView {...props} initialFilter={params.get("category") ?? "Все"} large={params.get("view") === "large"} />;
}

function setFilter(tab: string, large: boolean) {
  const url = new URL(location.href);
  if (tab === "Все") url.searchParams.delete("category");
  else url.searchParams.set("category", tab);
  if (large) url.searchParams.set("view", "large");
  else url.searchParams.delete("view");
  url.hash = "";
  window.history.replaceState(null, "", url);
}

function CatalogView({ paintings = [], digital, initialFilter, large = false, digitalOnly = false }: CatalogProps & { large?: boolean }) {
  const saved = useFavorites();
  const tabs: CatalogTab[] = ["Все", ...digitalCategories.filter((cat) => digital.some((item) => item.category === cat))];
  if (!digitalOnly && paintings.length) tabs.push("Живопись");
  const filter = initialFilter === "Архив" ? "Живопись" : initialFilter;
  const tab = filter === "Избранное" ? filter : tabs.find((name) => name === filter) ?? "Все";
  const favorites = tab === "Избранное";
  const show = (item: Artwork) => favorites ? saved.includes(item.slug) : tab === "Все" || item.category === tab;
  const groups = [
    { name: "Цифровое искусство", items: digital.filter(show) },
    { name: "Живопись", items: paintings.filter(show) },
  ].filter(({ items }) => items.length > 0);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  const from = new URLSearchParams({ from: digitalOnly ? "digital" : "work" });
  if (tab !== "Все") from.set("category", tab);
  if (large) from.set("view", "large");
  const Heading = digitalOnly ? "h2" : "h1";
  const id = digitalOnly ? "portfolio" : "catalog";
  const toggleLabel = large ? "Показать сеткой" : "Показать крупнее";
  return (
    <section id={id} className={`shell ${digitalOnly ? "digital-catalog" : "unified-catalog"}`} aria-labelledby={`${id}-title`}>
      <div className="catalog-heading">
        <Heading id={`${id}-title`} className="section-serif-title">
          {favorites ? "Избранное" : digitalOnly ? <>Все <em>иллюстрации</em></> : <>Все <em>работы</em></>}
          <sup aria-live="polite">{count}</sup>
        </Heading>
        <div className="catalog-tools">
          <button type="button" className="catalog-density" onClick={() => setFilter(tab, !large)}
            aria-label={toggleLabel} title={toggleLabel}>
            <span>{large ? "Сетка" : "Крупнее"}</span>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35">
              <path d={large ? "M1.5 1.5h7v7h-7zM11.5 1.5h7v7h-7zM1.5 11.5h7v7h-7zM11.5 11.5h7v7h-7z" : "M2 1.5h16v12H2zM2 18h16"} />
            </svg>
          </button>
        </div>
      </div>
      <div className="category-tabs" role="group" aria-label="Фильтр по типу работы">
        {tabs.map((name) => (
          <button key={name} type="button" aria-pressed={tab === name}
            className={`cat-tab ${name === tab ? "is-active" : ""}`} onClick={() => setFilter(name, large)}>
            {tabIcons[name]}
            <span>{name}</span>
            <BrushStroke variant="short" className="cat-brush" />
          </button>
        ))}
      </div>

      {favorites && (
        <p className="catalog-note" role="status">
          {count ? "Сохранено в этом браузере." : digitalOnly
            ? "Здесь появятся иллюстрации, которые вы отметите закладкой."
            : "Нажмите на закладку рядом с названием работы, чтобы сохранить её здесь."}
          {digitalOnly && <Link href="/work?category=Избранное" className="inline-art-link"> Всё избранное</Link>}
          {!count && <button type="button" onClick={() => setFilter("Все", large)}>Вернуться к работам <Arrow /></button>}
        </p>
      )}
      {groups.map(({ name, items }) => (
        <section key={name} className="catalog-group" aria-label={name}>
          {groups.length > 1 && <h2 className="catalog-group-title">{name}</h2>}
          <div className={`digital-masonry${large ? " is-large" : ""}${items.length === 1 ? " has-single" : ""}`}>
            {items.map((item, idx) => {
              const painting = item.type === "painting";
              const price = formatPrice(item.price, item.currency);
              const status = item.status && item.status !== "В наличии" ? item.status : price;
              const frame = item.gallery[0];
              return (
                <article className="catalog-item" id={item.slug} key={item.id}>
                  <Link href={`/artwork/${item.slug}?${from}`} className="digital-item" prefetch={false}>
                    <div className={`digital-item-media ${painting ? "is-painting-media" : ""}`}>
                      <Image src={item.image} alt={frame.alt} width={frame.width} height={frame.height}
                        sizes={large || items.length === 1 ? "(max-width: 740px) 90vw, 680px" : "(max-width: 1120px) 45vw, 30vw"}
                        loading={!digitalOnly && (idx < 2 || idx === Math.ceil(items.length / 2)) && name === groups[0].name ? "eager" : "lazy"} className="digital-item-img" />
                      {item.gallery.length > 1 && !painting && (
                        <span className="series-count" aria-label={`Кадров в серии — ${item.gallery.length}`}>
                          <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <path d="M1 4h9v9H1zM4 1h9v9" />
                          </svg>
                          {item.gallery.length}
                        </span>
                      )}
                    </div>
                    <div className="digital-item-caption">
                      <h3 className="digital-item-title">{item.title}</h3>
                      <span className="digital-item-meta">
                        {painting ? [formatDimensions(item), status].filter(Boolean).join(" · ") : item.category}
                      </span>
                    </div>
                  </Link>
                  <SaveWork slug={item.slug} title={item.title} compact />
                </article>
              );
            })}
          </div>
        </section>
      ))}
      <div className="digital-catalog-foot">
        {digitalOnly && <a href={SITE.telegramChannel} target="_blank" rel="noopener noreferrer" className="editorial-underline-link">
          <span>Портфолио в Telegram</span><Telegram />
          <BrushStroke variant="underline" className="link-brush" />
        </a>}
        {count > 4 && <a className="catalog-up" href={`#${id}`}>К фильтрам <Arrow direction="up" /></a>}
      </div>
    </section>
  );
}
