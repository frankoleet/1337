"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Artwork } from "@/types/artwork";
import { digitalCategories } from "@/types/artwork";
import { formatDimensions, formatPrice } from "@/data/artworks";
import { BrushStroke } from "./BrushStroke";

type UnifiedCatalogProps = {
  paintings: Artwork[];
  digital: Artwork[];
  initialFilter?: string;
};

export function UnifiedCatalog({
  paintings,
  digital,
  initialFilter,
}: UnifiedCatalogProps) {
  const defaultTab =
    initialFilter === "Живопись" || initialFilter === "Архив"
      ? "Живопись"
      : initialFilter && (digitalCategories as readonly string[]).includes(initialFilter)
        ? initialFilter
        : "Все";

  const [tab, setTab] = useState<string>(defaultTab);
  const tabs = ["Все", "Живопись", ...digitalCategories];

  const groups = [
    { name: "Живопись", items: tab === "Все" || tab === "Живопись" ? paintings : [] },
    { name: "Цифровое искусство", items: tab === "Все" ? digital : digital.filter((item) => item.category === tab) },
  ].filter(({ items }) => items.length);

  return (
    <section className="shell unified-catalog">
      <div className="editorial-page-head">
        <h1 className="section-serif-title">
          Все <em>работы</em>
        </h1>
        <div className="category-tabs" role="tablist" aria-label="Фильтр каталога">
          {tabs.map((name) => {
            const active = name === tab;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cat-tab ${active ? "is-active" : ""}`}
                onClick={() => setTab(name)}
              >
                <span>{name}</span>
                <BrushStroke variant="short" className="cat-brush" />
              </button>
            );
          })}
        </div>
      </div>

      {groups.map(({ name, items }) => (
        <section key={name} className="catalog-group">
          <h2 className="catalog-group-title">{name}</h2>
          <div className="digital-masonry unified-masonry">
            {items.map((item, idx) => {
              const price = formatPrice(item.price, item.currency);
              const dims = formatDimensions(item);
              return (
                <Link key={item.id} href={`/artwork/${item.slug}`} className="digital-item">
                  <div
                    className={`digital-item-media ${item.type === "painting" ? "is-painting-media" : ""}`}
                  >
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
                      {item.type === "painting"
                        ? [dims, price].filter(Boolean).join(" · ")
                        : item.category}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}
