import type { Metadata } from "next";
import { DigitalGallery } from "@/components/DigitalGallery";
import { digitalArtworks } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Цифровое искусство",
  description:
    "Цифровые портреты, персонажи, сюжетные иллюстрации и скетчи Artbufin. Работы создаются на заказ и передаются в электронном формате.",
  openGraph: {
    title: "Цифровое искусство | Artbufin",
    description: "Цифровые портреты, персонажи, иллюстрации и скетчи.",
    images: [
      {
        url: "/portfolio/pw-256-1.jpg",
        width: 2000,
        height: 2000,
        alt: "Тень в руках — цифровая иллюстрация Artbufin",
      },
    ],
  },
};

export default function DigitalPage() {
  return (
    <main id="main">
      <DigitalGallery items={digitalArtworks} />
    </main>
  );
}
