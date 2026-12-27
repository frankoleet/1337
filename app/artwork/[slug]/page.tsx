import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkShare } from "@/components/ArtworkShare";
import { ArtworkDetailViewer } from "@/components/ArtworkDetailViewer";
import { BrushStroke } from "@/components/BrushStroke";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Arrow } from "@/components/Icons";
import { PencilSketch } from "@/components/PencilSketch";
import {
  allArtworks,
  buildTelegramOrderUrl,
  digitalArtworks,
  formatDimensions,
  formatPrice,
  paintings,
} from "@/data/artworks";

type ArtworkPageProps = { params: Promise<{ slug: string }> };

function findArtwork(slug: string) {
  return allArtworks.find((item) => item.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return allArtworks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArtworkPageProps): Promise<Metadata> {
  const artwork = findArtwork((await params).slug);
  const cover = artwork.gallery[0];
  const dims = formatDimensions(artwork);
  const price = formatPrice(artwork.price, artwork.currency);
  const metaDesc =
    artwork.description ||
    [artwork.technique, dims, price].filter(Boolean).join(" · ");

  return {
    title: artwork.title,
    description: metaDesc,
    openGraph: {
      type: "article",
      title: `${artwork.title} | Artbufin`,
      description: metaDesc,
      images: [
        {
          url: cover.src,
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${artwork.title} | Artbufin`,
      description: metaDesc,
      images: [cover.src],
    },
  };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const artwork = findArtwork((await params).slug);
  const isPainting = artwork.type === "painting";
  const collection = isPainting ? paintings : digitalArtworks;
  const idx = collection.findIndex((item) => item.slug === artwork.slug);
  const previous = collection[(idx - 1 + collection.length) % collection.length];
  const next = collection[(idx + 1) % collection.length];

  const backHref = isPainting
    ? `/painting?work=${encodeURIComponent(artwork.slug)}`
    : artwork.featured ? `/digital?work=${encodeURIComponent(artwork.slug)}` : `/digital#${artwork.slug}`;
  const backLabel = isPainting ? "Все работы" : "Цифровое искусство";

  const dims = formatDimensions(artwork);
  const price = formatPrice(artwork.price, artwork.currency);
  const telegramUrl = buildTelegramOrderUrl(artwork);
  const isSold = artwork.status === "Продано";
  const ctaLabel = isPainting
    ? isSold
      ? "Заказать похожую работу"
      : "Забронировать в Telegram"
    : "Заказать похожую работу";

  const metaParts = isPainting
    ? [artwork.technique, dims, artwork.year].filter(Boolean)
    : [artwork.category, artwork.technique].filter(Boolean);

  const related = isPainting
    ? []
    : digitalArtworks
        .filter((item) => item.category === artwork.category && item.slug !== artwork.slug)
        .slice(0, 3);

  return (
    <main id="main">
      <section className="detail-page">
        <div className="shell">
          <Link href={backHref} className="detail-back-link">
            <Arrow direction="left" />
            <span>{backLabel}</span>
          </Link>

          <div className={`detail-layout ${isPainting ? "is-painting" : "is-digital"}`}>
            <div className="detail-left">
              <ArtworkDetailViewer key={artwork.slug} artwork={artwork} />
            </div>

            <div className="detail-right">
              {artwork.sketch && (
                <div className={`detail-sketch sketch-${artwork.sketch}`}>
                  <PencilSketch sketch={artwork.sketch} animate />
                </div>
              )}

              <EditorialTitle
                title={artwork.title}
                titleLines={artwork.titleLines}
                singleItalic={artwork.singleItalic}
                as="h1"
                variant="detail"
                showFlick
              />

              <p className="detail-meta-line">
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

              <div className="detail-divider" aria-hidden="true" />

              {isPainting ? (
                <div className="detail-price-row">
                  {price && <p className="detail-price">{price}</p>}
                  {artwork.status && (
                    <span className={`detail-status status-${isSold ? "sold" : artwork.status === "Забронировано" ? "reserved" : "available"}`}>
                      {artwork.paintSwatch ? (
                        <Image
                          src={artwork.paintSwatch}
                          alt=""
                          width={18}
                          height={18}
                          unoptimized
                          className="detail-status-swatch"
                        />
                      ) : (
                        <span
                          className="detail-status-dot"
                          style={{ backgroundColor: artwork.paletteColor }}
                        />
                      )}
                      <span>{artwork.status}</span>
                    </span>
                  )}
                </div>
              ) : (
                <p className="detail-digital-format">
                  Пример выполненного заказа. Похожую иллюстрацию можно заказать в электронном формате.
                </p>
              )}

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-cta-link"
              >
                <span className="detail-cta-inner">
                  <span>{ctaLabel}</span>
                  <Arrow direction="up-right" />
                </span>
                <span className="detail-cta-rule" aria-hidden="true" />
                <BrushStroke variant="underline" className="detail-cta-brush" />
              </a>
              <ArtworkShare key={artwork.slug} slug={artwork.slug} title={artwork.title} />
            </div>
          </div>

          <nav className="detail-pager" aria-label="Переход к другим работам">
            <Link href={`/artwork/${previous.slug}`} className="pager-link">
              <Arrow direction="left" />
              <span>{previous.title}</span>
            </Link>
            <Link href={`/artwork/${next.slug}`} className="pager-link pager-next">
              <span>{next.title}</span>
              <Arrow direction="right" />
            </Link>
          </nav>
        </div>
      </section>

      {related.length > 0 && (
        <section className="shell detail-related" aria-labelledby="related-heading">
          <div className="detail-related-head">
            <h2 id="related-heading" className="section-serif-title">
              Ещё из категории <em>{artwork.category.toLowerCase()}</em>
            </h2>
            <Link href="/digital" className="editorial-underline-link">
              <span>Все цифровые работы</span>
              <Arrow direction="right" />
              <BrushStroke variant="underline" className="link-brush" />
            </Link>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <Link key={item.id} href={`/artwork/${item.slug}`} className="digital-item">
                <div className="digital-item-media">
                  <Image
                    src={item.image}
                    alt={item.gallery[0].alt}
                    width={item.gallery[0].width}
                    height={item.gallery[0].height}
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="digital-item-img"
                  />
                </div>
                <div className="digital-item-caption">
                  <h3 className="digital-item-title">{item.title}</h3>
                  <span className="digital-item-meta">{item.category}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
