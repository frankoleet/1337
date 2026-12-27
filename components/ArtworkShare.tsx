"use client";

import { useEffect, useRef, useState } from "react";
import { getArtworkUrl } from "@/data/artworks";
import { Arrow } from "./Icons";

export function ArtworkShare({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (fallback) field.current?.select();
  }, [fallback]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    const url = getArtworkUrl(slug, location.origin);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFallback("");
    } catch {
      setFallback(url);
      field.current?.select();
    }
  }

  async function share() {
    const url = getArtworkUrl(slug, location.origin);
    if (navigator.share) {
      try {
        await navigator.share({ title: `${title} — Artbufin`, text: `«${title}» — Artbufin`, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setFallback(fallback ? "" : url);
  }

  return (
    <div className="work-share">
      <button type="button" onClick={share}>Поделиться <Arrow direction="up-right" /></button>
      <button type="button" onClick={copyLink} aria-live="polite">
        {copied ? "Ссылка скопирована" : "Скопировать ссылку"}
      </button>
      {fallback && (
        <div className="work-share-options">
          <input ref={field} readOnly aria-label="Ссылка на работу" value={fallback} onFocus={(e) => e.target.select()} />
          <a href={`https://t.me/share/url?url=${encodeURIComponent(fallback)}&text=${encodeURIComponent(title)}`}
            target="_blank" rel="noopener noreferrer">Отправить в Telegram <Arrow direction="up-right" /></a>
        </div>
      )}
    </div>
  );
}
