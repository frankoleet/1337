"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const key = "artbufin-favorites";
const empty: readonly string[] = [];
let cache: readonly string[] | undefined;
const subscribers = new Set<() => void>();

function read() {
  if (cache) return cache;
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    cache = Array.isArray(data) ? [...new Set(data.filter((s): s is string => typeof s === "string"))] : empty;
  } catch {
    cache = empty;
  }
  return cache;
}

function notify() {
  subscribers.forEach((update) => update());
}

function onStorage(event: StorageEvent) {
  if (event.key === key || event.key === null) {
    cache = undefined;
    notify();
  }
}

function subscribe(update: () => void) {
  if (subscribers.size === 0) window.addEventListener("storage", onStorage);
  subscribers.add(update);
  return () => {
    subscribers.delete(update);
    if (!subscribers.size) window.removeEventListener("storage", onStorage);
  };
}

export function useFavorites() {
  return useSyncExternalStore(subscribe, read, () => empty);
}

function toggle(slug: string) {
  const current = read();
  cache = current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug];
  try {
    localStorage.setItem(key, JSON.stringify(cache));
  } catch {
    // Keep the selection in this tab when storage is unavailable.
  }
  notify();
}

export function Bookmark({ filled = false }: { filled?: boolean }) {
  return (
    <svg aria-hidden="true" width="21" height="23" viewBox="0 0 21 23"
      fill={filled ? "currentColor" : "none"} stroke="currentColor"
      strokeWidth="1.4" strokeLinejoin="round">
      <path d="M4 2.5h13v17.9l-6.5-4.6L4 20.4z" />
    </svg>
  );
}

export function FavoritesLink({ onNavigate }: { onNavigate?: () => void }) {
  const count = useFavorites().length;
  return (
    <Link href="/work?category=Избранное" className="favorites-link"
      aria-label={`Избранное, работ — ${count}`} title="Избранное" onClick={onNavigate}>
      <Bookmark filled={count > 0} />
      {count > 0 && <span aria-hidden="true">{count}</span>}
    </Link>
  );
}

export function SaveWork({ slug, title, compact = false }: { slug: string; title: string; compact?: boolean }) {
  const saved = useFavorites().includes(slug);
  const label = saved ? "Убрать из избранного" : "Добавить в избранное";
  return (
    <button type="button" className={`save-work${compact ? " compact" : ""}`}
      aria-label={`${label} «${title}»`} title={label} aria-pressed={saved} onClick={() => toggle(slug)}>
      <Bookmark filled={saved} />
      {!compact && <span>{saved ? "В избранном" : "В избранное"}</span>}
    </button>
  );
}
