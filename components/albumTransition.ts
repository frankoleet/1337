import type { MouseEvent } from "react";

let origin: { rect: DOMRect; src: string; at: number } | undefined;

export function captureCover(event: MouseEvent<HTMLAnchorElement>) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const image = event.currentTarget.closest(".stage-grid")?.querySelector<HTMLImageElement>(".is-current img");
  if (image && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    origin = { rect: image.getBoundingClientRect(), src: image.src, at: performance.now() };
  }
}

export function hasPendingCover(root: HTMLElement) {
  if (!origin || performance.now() - origin.at > 1200) return false;
  const photo = root.querySelector<HTMLImageElement>(".detail-main-btn .is-current img");
  return Boolean(photo && photo.src === origin.src);
}

export function expandCover(image: HTMLImageElement) {
  if (!origin || origin.src !== image.src || performance.now() - origin.at > 1200) return;
  const from = origin.rect;
  origin = undefined;
  const to = image.getBoundingClientRect();
  if (!to.width || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const dx = from.left - to.left + (from.width - to.width) / 2;
  const dy = from.top - to.top + (from.height - to.height) / 2;
  return image.animate([
    { transform: `translate(${dx}px, ${dy}px) scale(${from.width / to.width})` },
    { transform: "none" },
  ], { duration: 590, easing: "cubic-bezier(.23,.62,.28,1)" });
}
