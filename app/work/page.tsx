import type { Metadata } from "next";
import { UnifiedCatalog } from "@/components/UnifiedCatalog";
import { digitalArtworks, paintings } from "@/data/artworks";

export const metadata: Metadata = {
  title: "Все работы",
  description:
    "Полный каталог Artbufin — живопись маслом на холсте и цифровые иллюстрации.",
};

type WorkPageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const { category } = await searchParams;
  return (
    <main id="main">
      <UnifiedCatalog
        paintings={paintings}
        digital={digitalArtworks}
        initialFilter={category}
      />
    </main>
  );
}
