import type { Metadata } from "next";
import { Suspense } from "react";
import { PaintingStage } from "@/components/PaintingStage";
import { PaintingStageFromQuery } from "@/components/PaintingStageFromQuery";
import { paintings } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Живопись",
  description:
    "Оригинальные картины маслом на холсте от Artbufin. Живая фактура, натуральные материалы и выбор работы по палитре.",
  openGraph: {
    title: "Живопись | Artbufin",
    description: "Оригинальные картины маслом на холсте.",
    images: [
      {
        url: "/img/pic5.jpg",
        width: 806,
        height: 931,
        alt: "Ветры Востока — картина Artbufin",
      },
    ],
  },
};

export default function PaintingPage() {
  return (
    <main id="main">
      <Suspense fallback={<PaintingStage items={paintings} />}>
        <PaintingStageFromQuery items={paintings} />
      </Suspense>
    </main>
  );
}
