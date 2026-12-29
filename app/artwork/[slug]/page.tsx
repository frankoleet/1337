import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkReturn } from "@/components/ArtworkReturn";
import { SaveWork } from "@/components/Favorites";
import { WallPreview } from "@/components/WallPreview";
import { ArtworkShare } from "@/components/ArtworkShare";
import { ArtworkCaption, ArtworkOrderLink } from "@/components/ArtworkInfo";
import { ArtworkDetailViewer } from "@/components/ArtworkDetailViewer";
import { BrushStroke } from "@/components/BrushStroke";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Arrow, FileImageIcon } from "@/components/Icons";
import { PencilSketch } from "@/components/PencilSketch";
import {
  allArtworks,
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
    alternates: { canonical: `/artwork/${artwork.slug}` },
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

  const dims = formatDimensions(artwork);
  const price = formatPrice(artwork.price, artwork.currency);
  const isSold = artwork.status === "Продано";

  const related = isPainting
    ? []
    : digitalArtworks
        .filter((item) => item.category === artwork.category && item.slug !== artwork.slug)
        .slice(0, 3);

  return (
    <main id="main">
      <section className="detail-page">
        <div className="shell">
          <div className="detail-toolbar">
            <ArtworkReturn slug={artwork.slug} painting={isPainting} featured={artwork.featured} />
            <div className="detail-tools" role="group" aria-label="Действия с работой">
              <SaveWork title={artwork.title} slug={artwork.slug} />
              <ArtworkShare key={artwork.slug} slug={artwork.slug} title={artwork.title} />
            </div>
          </div>

          <div className={`detail-layout ${isPainting ? "is-painting" : "is-digital"}`}>
            <div className="detail-left">
              <ArtworkDetailViewer key={artwork.slug} artwork={artwork} />
            </div>

            <div className="detail-right">
              <div className="detail-heading">
                <EditorialTitle
                  title={artwork.title}
                  titleLines={artwork.titleLines}
                  singleItalic={artwork.singleItalic}
                  as="h1"
                  variant="detail"
                  showFlick
                  aside={
                    artwork.sketch ? (
                      <PencilSketch sketch={artwork.sketch} animate />
                    ) : undefined
                  }
                />
              </div>

              {isPainting ? (
                <p className="detail-meta-line">
                  {[artwork.technique, dims, artwork.year].filter(Boolean).map((part, i) => (
                    <span key={i} className="stage-meta-item">
                      {i > 0 && <span className="stage-meta-dot" aria-hidden="true" />}
                      {part}
                    </span>
                  ))}
                </p>
              ) : (
                <ArtworkCaption category={artwork.category} note={artwork.technique} />
              )}

              {artwork.description && <p className="detail-description">{artwork.description}</p>}

              <div className="detail-divider" aria-hidden="true" />

              {isPainting && (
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
              )}

              <ArtworkOrderLink artwork={artwork} />
              {!isPainting && (
                <p className="detail-digital-format">
                  <FileImageIcon />
                  Готовую работу пришлю файлом
                </p>
              )}
            </div>
          </div>

          {isPainting && <WallPreview artwork={artwork} />}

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
            <Link href="/digital#portfolio" className="editorial-underline-link">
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
                    sizes="(max-width: 1120px) 45vw, 33vw"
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
