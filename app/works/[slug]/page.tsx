import { redirect } from "next/navigation";
import { allArtworks } from "@/data/artworks";

export function generateStaticParams() {
  return allArtworks.map(({ slug }) => ({ slug }));
}

export default async function LegacyArtworkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/artwork/${encodeURIComponent(slug)}`);
}
