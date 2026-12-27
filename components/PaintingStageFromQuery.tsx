"use client";

import { useSearchParams } from "next/navigation";
import type { Artwork } from "@/types/artwork";
import { PaintingStage } from "./PaintingStage";

export function PaintingStageFromQuery({ items }: { items: Artwork[] }) {
  const params = useSearchParams();
  const slug = params.get("work") ?? undefined;
  return <PaintingStage items={items} initialSlug={slug} />;
}
