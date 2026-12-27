import Link from "next/link";
import { BrushStroke } from "@/components/BrushStroke";
import { EditorialTitle } from "@/components/EditorialTitle";
import { Arrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <main id="main" className="shell not-found-page">
      <p className="not-found-code">404</p>
      <EditorialTitle
        title="Страница не найдена"
        titleLines={["Страница", "не найдена"]}
        as="h1"
        variant="detail"
        showFlick
      />
      <Link href="/painting" className="editorial-underline-link">
        <span>Вернуться к работам</span>
        <Arrow direction="right" />
        <BrushStroke variant="underline" className="link-brush" />
      </Link>
    </main>
  );
}
