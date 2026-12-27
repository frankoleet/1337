import Link from "next/link";
import { ArtbufinLogo } from "./ArtbufinLogo";
import { Arrow } from "./Icons";
import { SITE } from "@/data/artworks";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <ArtbufinLogo height={30} asMark />
          <p className="footer-note">
            Живопись маслом на холсте и цифровая иллюстрация
          </p>
        </div>

        <nav className="footer-nav" aria-label="Ссылки в подвале">
          <Link href="/painting">Живопись</Link>
          <Link href="/digital">Цифровое искусство</Link>
          <Link href="/work">Все работы</Link>
          <Link href="/about">О художнике</Link>
          <Link href="/order">Как заказать</Link>
          <a
            href={SITE.telegramChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-ext"
          >
            Telegram-канал <Arrow direction="up-right" />
          </a>
          <a
            href={SITE.telegramContact}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-ext"
          >
            {SITE.telegramHandle} <Arrow direction="up-right" />
          </a>
        </nav>

        <p className="footer-copy">© {new Date().getFullYear()} Artbufin</p>
      </div>
    </footer>
  );
}
