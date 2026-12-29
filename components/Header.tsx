"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FavoritesLink } from "./Favorites";
import { DirectionSwitch } from "./DirectionSwitch";
import { ArtbufinLogo } from "./ArtbufinLogo";
import { BrushStroke } from "./BrushStroke";
import { DigitalIcon, PaintingIcon, Telegram } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { SITE, allArtworks, buildTelegramOrderUrl } from "@/data/artworks";

const navigation = [
  { label: "Все работы", href: "/work", match: "work" },
  { label: "О художнике", href: "/about", match: "about" },
  { label: "Как заказать", href: "/order", match: "order" },
] as const;

function isNavActive(pathname: string, match: (typeof navigation)[number]["match"]) {
  if (match === "work") return pathname === "/work";
  if (match === "about") return pathname.startsWith("/about");
  if (match === "order") return pathname.startsWith("/order");
  return false;
}

export function Header() {
  const pathname = usePathname();
  const artwork = allArtworks.find((item) => pathname === `/artwork/${item.slug}`);
  const digital = pathname === "/" || pathname === "/digital" || artwork?.type === "digital";
  const contactUrl = buildTelegramOrderUrl(artwork);
  const direction = digital ? "digital" :
    pathname === "/painting" || artwork?.type === "painting" ? "painting" : undefined;
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () => setOpenPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    if (!menuOpen) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    document.querySelector(".mobile-drawer-inner")?.scrollTo(0, 0);

    const media = matchMedia("(min-width: 901px)");
    function closeOnResize() {
      if (media.matches) setOpenPath(null);
    }
    media.addEventListener("change", closeOnResize);
    const behind = document.querySelectorAll<HTMLElement>("main, .site-footer");
    behind.forEach((el) => { el.inert = true; });

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuBtnRef.current?.focus();
      }
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", closeMenu);
    return () => {
      media.removeEventListener("change", closeOnResize);
      behind.forEach((el) => { el.inert = false; });
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", closeMenu);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="shell header-bar">
          <div className="header-logo">
            <ArtbufinLogo animate className="header-logo-mark" onNavigate={closeMenu} />
          </div>

          <nav className="desktop-nav" aria-label="Основная навигация">
            <DirectionSwitch active={direction} />
            {navigation.map((item) => {
              const active = isNavActive(pathname, item.match);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span>{item.label}</span>
                  <BrushStroke variant="underline" className="nav-brush" />
                </Link>
              );
            })}
          </nav>

          <div className="header-right-actions">
            <ThemeToggle className="header-theme-desktop" />
            <FavoritesLink onNavigate={closeMenu} />

            <a
              className="tg-header-link"
              aria-label="Написать в Telegram"
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="tg-label-desktop">Написать в Telegram</span>
              <span className="tg-label-mobile">Написать</span>
              <Telegram />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              className={`menu-btn ${menuOpen ? "is-open" : ""}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
              onClick={toggleMenu}
            >
              <span className="menu-line menu-line-top" aria-hidden="true" />
              <span className="menu-line menu-line-bot" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="header-rule" aria-hidden="true" />
      </header>

      {/* Mobile full-paper navigation overlay */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-inner">
          <nav className="mobile-nav" aria-label="Мобильное меню">
            <Link
              href="/digital"
              className={`mobile-nav-link ${direction === "digital" ? "is-active" : ""}`}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-nav-label">
                <DigitalIcon className="mobile-nav-icon" />
                <span>Цифровое искусство</span>
              </span>
              <BrushStroke variant="short" className="mobile-nav-brush" />
            </Link>
            <Link
              href="/painting"
              className={`mobile-nav-link ${direction === "painting" ? "is-active" : ""}`}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="mobile-nav-label">
                <PaintingIcon className="mobile-nav-icon" />
                <span>Живопись</span>
              </span>
              <BrushStroke variant="short" className="mobile-nav-brush" />
            </Link>
            {navigation.map((item) => {
              const active = isNavActive(pathname, item.match);
              return (
                <Link key={item.href} href={item.href}
                  className={`mobile-nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined} onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}>
                  <span>{item.label}</span>
                  <BrushStroke variant="short" className="mobile-nav-brush" />
                </Link>
              );
            })}
          </nav>

          <div className="mobile-drawer-footer">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-tg-link"
              tabIndex={menuOpen ? 0 : -1}
            >
              <Telegram /> Написать в Telegram
            </a>
            <a
              href={SITE.telegramChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-tg-sub"
              aria-label={`Портфолио ${SITE.channelHandle} — канал в Telegram`}
              tabIndex={menuOpen ? 0 : -1}
            >
              <Telegram /> Портфолио {SITE.channelHandle}
            </a>
            <div className="mobile-theme-row">
              <span>Оформление</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
