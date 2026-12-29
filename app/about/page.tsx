import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArtbufinLogo } from "@/components/ArtbufinLogo";
import { BrushStroke } from "@/components/BrushStroke";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Telegram } from "@/components/Icons";
import { PencilSketch } from "@/components/PencilSketch";
import { artistProfile } from "@/data/artist";
import { SITE } from "@/data/artworks";

export const metadata: Metadata = {
  title: "О художнике",
  description:
    "Artbufin — персональный сайт художника: масляная живопись на холсте и цифровая иллюстрация на заказ.",
};

export default function AboutPage() {
  const hasPhotos = Boolean(artistProfile.portraitImage || artistProfile.studioImage);

  return (
    <main id="main">
      <section className="shell editorial-page about-page">
        <div className="about-layout">
          <div className="about-lead-col">
            <div className="about-sketch">
              <PencilSketch sketch="lamp" animate />
            </div>
            <EditorialTitle
              title="О художнике"
              titleLines={["О", "художнике"]}
              as="h1"
              variant="detail"
              showFlick
            />
            {artistProfile.fullName && (
              <p className="about-submeta">
                {artistProfile.fullName}
                {artistProfile.city ? ` · ${artistProfile.city}` : ""}
              </p>
            )}
          </div>

          <div className="about-content-col">
            <p className="editorial-lead">{artistProfile.lead}</p>

            <div className="about-paragraphs">
              {artistProfile.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-directions">
              <div className="about-dir-row">
                <span className="about-dir-num">01</span>
                <div className="about-dir-body">
                  <h2>Цифровое искусство</h2>
                  <p>
                    Портреты, персонажи, сюжетные иллюстрации и скетчи на заказ. Примеры работ собраны в разделе{" "}
                    <Link href="/digital" className="inline-art-link">
                      Цифровое искусство
                    </Link>
                    .
                  </p>
                </div>
              </div>

              <div className="about-dir-row">
                <span className="about-dir-num">02</span>
                <div className="about-dir-body">
                  <h2>Живопись</h2>
                  <p>
                    Оригинальные картины маслом на холсте. Готовые работы представлены в разделе{" "}
                    <Link href="/painting" className="inline-art-link">
                      Живопись
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>

            <div className="about-signature-block">
              <ArtbufinLogo height={52} asMark />
              <div className="about-links">
                <a
                  href={SITE.telegramContact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline-link"
                >
                  <span>Написать в Telegram ({SITE.telegramHandle})</span>
                  <Telegram />
                  <BrushStroke variant="underline" className="link-brush" />
                </a>
                <a
                  href={SITE.telegramChannel}
                  aria-label={`Портфолио (${SITE.channelHandle}) — канал в Telegram`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-underline-link editorial-underline-muted"
                >
                  <span>Портфолио ({SITE.channelHandle})</span>
                  <Telegram />
                  <BrushStroke variant="underline" className="link-brush" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {hasPhotos && (
          <div className="about-photos">
            {artistProfile.portraitImage && (
              <figure className="about-figure">
                <Image
                  src={artistProfile.portraitImage.src}
                  alt={artistProfile.portraitImage.alt}
                  width={artistProfile.portraitImage.width}
                  height={artistProfile.portraitImage.height}
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </figure>
            )}
            {artistProfile.studioImage && (
              <figure className="about-figure">
                <Image
                  src={artistProfile.studioImage.src}
                  alt={artistProfile.studioImage.alt}
                  width={artistProfile.studioImage.width}
                  height={artistProfile.studioImage.height}
                  sizes="(max-width: 900px) 100vw, 48vw"
                />
              </figure>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
