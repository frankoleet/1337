import type { Metadata } from "next";
import { Suspense } from "react";
import { PaintingStage } from "@/components/PaintingStage";
import { PaintingStageFromQuery } from "@/components/PaintingStageFromQuery";
import { paintings } from "@/data/artworks";

export const metadata: Metadata = {
  title: {
    absolute: "Artbufin — живопись на холсте и цифровая иллюстрация",
  },
  description:
    "Авторские картины маслом на холсте и цифровые иллюстрации на заказ. Выбирайте произведения по цвету в галерее Artbufin.",
};

export default function HomePage() {
  return (
    <main id="main">
      <Suspense fallback={<PaintingStage items={paintings} />}>
        <PaintingStageFromQuery items={paintings} />
      </Suspense>
    </main>
  );
}
