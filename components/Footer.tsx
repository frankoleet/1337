import Link from "next/link";
import { ArtbufinLogo } from "./ArtbufinLogo";
import { Telegram } from "./Icons";
import { SITE } from "@/data/artworks";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <ArtbufinLogo height={30} asMark />
          <p className="footer-note">
            Рисую для Вас
          </p>
        </div>

        <nav className="footer-nav" aria-label="Ссылки в подвале">
          <div className="footer-col">
            <span className="footer-col-label" aria-hidden="true">Разделы</span>
            <Link href="/digital">Цифровое искусство</Link>
            <Link href="/painting">Живопись</Link>
            <Link href="/work">Все работы</Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-label" aria-hidden="true">Инфо и связь</span>
            <Link href="/about">О художнике</Link>
            <Link href="/order">Как заказать</Link>
            <a
              href={SITE.telegramChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ext footer-ext-accent"
            >
              <Telegram /> Telegram-канал
            </a>
            <a
              href={SITE.telegramContact}
              aria-label={`Написать ${SITE.telegramHandle} в Telegram`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-ext footer-ext-accent"
            >
              <Telegram /> {SITE.telegramHandle}
            </a>
          </div>
        </nav>

        <p className="footer-copy">© 2025 Artbufin</p>
      </div>
    </footer>
  );
}
