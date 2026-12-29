"use client";

import { type MouseEvent, useEffect, useRef, useState } from "react";
import { getArtworkUrl } from "@/data/artworks";
import { CheckIcon, LinkIcon, ShareIcon, Telegram } from "./Icons";

export function ArtworkShare({ slug, title }: { slug: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const [fallback, setFallback] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!fallback) return;
    field.current?.focus({ preventScroll: true });
    field.current?.select();
  }, [fallback]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink(event: MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget;
    const url = getArtworkUrl(slug, location.origin);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setFallback("");
    } catch {
      setCopied(false);
      setFallback(url);
      field.current?.select();
    }
  }

  async function share(event: MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget;
    setCopied(false);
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
    <div
      className="work-share"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFallback("");
      }}
      onKeyDown={(event) => {
        if (fallback && event.key === "Escape") {
          setFallback("");
          trigger.current?.focus();
        }
      }}
    >
      <button type="button" aria-label="Поделиться" onClick={share}>
        <ShareIcon />
      </button>
      <button
        type="button"
        aria-label="Скопировать ссылку"
        className={copied ? "is-copied" : undefined}
        onClick={copyLink}
      >
        {copied ? <CheckIcon /> : <LinkIcon />}
      </button>
      <span className="work-share-status" role="status">{copied && "Ссылка скопирована"}</span>
      {fallback && (
        <div className="work-share-options">
          <input ref={field} readOnly aria-label="Ссылка на работу" value={fallback} onFocus={(e) => e.target.select()} />
          <a href={`https://t.me/share/url?url=${encodeURIComponent(fallback)}&text=${encodeURIComponent(title)}`}
            target="_blank" rel="noopener noreferrer">Отправить в Telegram <Telegram /></a>
        </div>
      )}
    </div>
  );
}
