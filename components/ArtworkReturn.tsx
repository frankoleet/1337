"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Arrow } from "./Icons";

interface ReturnProps {
  slug: string;
  painting: boolean;
  featured: boolean;
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link className="detail-back-link" href={href}>
      <Arrow direction="left" /><span>{label}</span>
    </Link>
  );
}

function ReturnToGallery({ slug, painting, featured }: ReturnProps) {
  const params = useSearchParams();
  const from = params.get("from");
  if (from === "work" || from === "digital") {
    const filter = params.get("category");
    const target = new URLSearchParams();
    if (filter) target.set("category", filter);
    if (params.get("view") === "large") target.set("view", "large");
    const label = filter === "Избранное" ? "Избранное" : from === "work" ? "Все работы" : "Иллюстрации";
    return <BackLink href={`/${from}${target.size ? "?" + target : ""}#${slug}`} label={label} />;
  }
  if (painting) return <BackLink href={`/painting?work=${slug}`} label="К живописи" />;
  return <BackLink href={featured ? `/digital?work=${slug}` : `/digital#${slug}`} label="Иллюстрации" />;
}

export function ArtworkReturn(props: ReturnProps) {
  return (
    <Suspense fallback={<BackLink href="/work" label="Все работы" />}>
      <ReturnToGallery {...props} />
    </Suspense>
  );
}
