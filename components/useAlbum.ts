"use client";

import { useCallback, useEffect, useState } from "react";
import type { Artwork } from "@/types/artwork";

export function rememberWork(item: Artwork) {
  try {
    localStorage.setItem(`artbufin-last-${item.type}`, item.slug);
  } catch {
    // Browsing still works when storage is disabled.
  }
}

export function useAlbumKeys(move: (delta: number) => void, enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input,textarea,select,[contenteditable],.digital-catalog,.site-footer") ||
          document.querySelector("dialog[open], .mobile-drawer.is-open")) return;
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const tabs = target?.closest('[role="tablist"]');
      if (tabs) {
        const buttons = Array.from(tabs.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
        const current = buttons.findIndex((button) => button === target);
        if (current !== -1) {
          event.preventDefault();
          const next = buttons[(current + delta + buttons.length) % buttons.length];
          next.focus({ preventScroll: true });
          next.click();
          return;
        }
      }
      const stage = document.querySelector(".stage-section");
      if (stage && stage.getBoundingClientRect().bottom < 0) return;
      event.preventDefault();
      move(delta);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled, move]);
}

export function useAlbum(items: Artwork[], initialSlug?: string) {
  const [index, setIndex] = useState(() => Math.max(0, items.findIndex((item) => item.slug === initialSlug)));
  const total = items.length;
  const type = items[0]?.type;

  useEffect(() => {
    if (!type) return;
    let slug = initialSlug || new URLSearchParams(location.search).get("work");
    try {
      slug ||= localStorage.getItem(`artbufin-last-${type}`);
    } catch {
      // Only URL selection is available.
    }
    const restored = items.findIndex((item) => item.slug === slug);
    if (restored < 0) return;
    if (initialSlug) rememberWork(items[restored]);
    const frame = requestAnimationFrame(() => setIndex(restored));
    return () => cancelAnimationFrame(frame);
  }, [items, type, initialSlug]);

  const select = useCallback((next: number) => {
    const i = (next + total) % total;
    setIndex(i);
    rememberWork(items[i]);
    const url = new URL(location.href);
    if (url.searchParams.has("work")) {
      url.searchParams.set("work", items[i].slug);
      history.replaceState(null, "", url);
    }
  }, [items, total]);

  const move = useCallback((delta: number) => select(index + delta), [index, select]);
  useAlbumKeys(move, total > 1);
  return { index, select, move };
}
