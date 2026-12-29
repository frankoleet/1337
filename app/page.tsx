import type { Metadata } from "next";
import { DigitalGallery } from "@/components/DigitalGallery";
import { digitalArtworks } from "@/data/artworks";

export const metadata: Metadata = {
  title: {
    absolute: "Artbufin — цифровая иллюстрация и живопись на холсте",
  },
  description:
    "Цифровые иллюстрации, портреты и персонажи на заказ, а также авторские картины маслом на холсте в галерее Artbufin.",
  openGraph: {
    title: "Artbufin — цифровая иллюстрация и живопись на холсте",
    description:
      "Цифровые портреты, персонажи, иллюстрации и оригинальные картины маслом на холсте.",
    images: [
      {
        url: "/portfolio/pw-256-1.jpg",
        width: 2000,
        height: 2000,
        alt: "Тень в руках — цифровая иллюстрация Artbufin",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artbufin — цифровая иллюстрация и живопись на холсте",
    description:
      "Цифровые портреты, персонажи, иллюстрации и оригинальные картины маслом на холсте.",
    images: ["/portfolio/pw-256-1.jpg"],
  },
};

export default function HomePage() {
  return (
    <main id="main">
      <DigitalGallery items={digitalArtworks} />
    </main>
  );
}
