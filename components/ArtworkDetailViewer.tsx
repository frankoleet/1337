"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Artwork } from "@/types/artwork";
import { BrushStroke } from "./BrushStroke";
import { AlbumImage } from "./AlbumImage";
import { expandCover } from "./albumTransition";
import { rememberWork, useAlbumKeys } from "./useAlbum";
import { useSwipe } from "./useSwipe";
import { Arrow } from "./Icons";

type ArtworkDetailViewerProps = {
  artwork: Artwork;
};

type Offset = { x: number; y: number };

export function ArtworkDetailViewer({ artwork }: ArtworkDetailViewerProps) {
  const { gallery, title, type } = artwork;
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"single" | "strip">("single");
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Zoom / Pan state inside fullscreen lightbox
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const draggedRef = useRef(false);
  const touchMovedRef = useRef(false);
  const pinchRef = useRef<{ dist: number; zoom: number; point: Offset; offset: Offset } | null>(null);
  const touchTime = useRef(-Infinity);
  const lastTap = useRef<{ time: number; x: number; y: number } | null>(null);
  const scale = useRef(1);
  const stageSize = useRef({ width: 0, height: 0 });
  const photoRef = useRef<HTMLImageElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const originRef = useRef<{ rect: DOMRect; index: number } | null>(null);
  const closingRef = useRef(false);
  const dialogAnimRef = useRef<Animation | null>(null);
  const photoAnimRef = useRef<Animation | null>(null);

  useEffect(() => { scale.current = zoom; }, [zoom]);

  const current = gallery[index];
  const isPainting = type === "painting";

  const resetZoom = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  }, []);

  const move = useCallback(
    (delta: number) => {
      setIndex((prev) => (prev + delta + gallery.length) % gallery.length);
      resetZoom();
    },
    [gallery.length, resetZoom],
  );

  const browsing = mode === "single" && gallery.length > 1 && !lightboxOpen;
  const swipe = useSwipe<HTMLDivElement>(move, browsing);
  useAlbumKeys(move, browsing);
  useEffect(() => {
    rememberWork(artwork);
  }, [artwork]);

  useEffect(() => {
    const photo = document.querySelector<HTMLImageElement>(".detail-main-btn .is-current img");
    if (!photo) return;
    const animation = expandCover(photo);
    return () => animation?.cancel();
  }, []);

  const cancelAnims = useCallback(() => {
    dialogAnimRef.current?.cancel();
    photoAnimRef.current?.cancel();
    dialogAnimRef.current = null;
    photoAnimRef.current = null;
  }, []);

  useEffect(() => cancelAnims, [cancelAnims]);

  const computeOriginTransform = useCallback((photo: HTMLImageElement, targetRect: DOMRect) => {
    const to = photo.getBoundingClientRect();
    if (!to.width || !to.height || !targetRect.width || !targetRect.height) return null;
    const dx = targetRect.left - to.left + (targetRect.width - to.width) / 2;
    const dy = targetRect.top - to.top + (targetRect.height - to.height) / 2;
    const scaleFactor = Math.min(targetRect.width / to.width, targetRect.height / to.height);
    return `translate3d(${dx}px, ${dy}px, 0) scale(${scaleFactor})`;
  }, []);

  const openLightbox = useCallback(
    (idx?: number, triggerEl?: HTMLElement | null) => {
      cancelAnims();
      closingRef.current = false;
      const targetIndex = typeof idx === "number" ? idx : index;
      const sourceImg =
        triggerEl?.querySelector<HTMLImageElement>(".is-current img") ??
        triggerEl?.querySelector<HTMLImageElement>("img") ??
        null;
      originRef.current = sourceImg
        ? { rect: sourceImg.getBoundingClientRect(), index: targetIndex }
        : null;
      if (typeof idx === "number") setIndex(idx);
      resetZoom();
      lastTap.current = null;
      stageRef.current?.classList.remove("is-backdrop");
      setLightboxOpen(true);
      if (dialogRef.current && !dialogRef.current.open) {
        if (history.state?.artbufinPhoto !== artwork.slug) {
          history.pushState({ artbufinPhoto: artwork.slug }, "", location.href);
        }
        dialogRef.current.showModal();
      }
    },
    [artwork.slug, cancelAnims, index, resetZoom],
  );

  useLayoutEffect(() => {
    if (!lightboxOpen) return;
    const dialog = dialogRef.current;
    const photo = photoRef.current;
    if (!dialog || !photo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    cancelAnims();
    const origin = originRef.current;
    const fromTransform =
      origin && origin.index === index
        ? computeOriginTransform(photo, origin.rect)
        : null;

    dialogAnimRef.current = dialog.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 260, easing: "cubic-bezier(.22,.65,.26,1)" },
    );
    photoAnimRef.current = photo.animate(
      fromTransform
        ? [{ transform: fromTransform }, { transform: "translate3d(0px, 0px, 0) scale(1)" }]
        : [
            { opacity: 0, transform: "translate3d(0px, 0px, 0) scale(0.95)" },
            { opacity: 1, transform: "translate3d(0px, 0px, 0) scale(1)" },
          ],
      { duration: 340, easing: "cubic-bezier(.22,.65,.26,1)" },
    );
    // Run only when opening the lightbox, not when switching frames inside it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightboxOpen, cancelAnims, computeOriginTransform]);

  const closeLightbox = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closingRef.current) return;
    stageRef.current?.classList.remove("is-backdrop");

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cancelAnims();
      dialog.close();
      setLightboxOpen(false);
      resetZoom();
      return;
    }

    closingRef.current = true;
    const photo = photoRef.current;
    const currentOpacity = getComputedStyle(dialog).opacity || "1";
    cancelAnims();

    let toTransform: string | null = null;
    if (photo && scale.current === 1) {
      const targetEl =
        mode === "single"
          ? document.querySelector<HTMLImageElement>(".detail-main-btn .is-current img")
          : document.querySelectorAll<HTMLImageElement>(".detail-series-item img")[index];
      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight) {
          toTransform = computeOriginTransform(photo, rect);
        }
      }
    }

    const dAnim = dialog.animate(
      [{ opacity: currentOpacity }, { opacity: 0 }],
      { duration: 240, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" },
    );
    dialogAnimRef.current = dAnim;

    if (photo) {
      const baseTransform = `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`;
      photoAnimRef.current = photo.animate(
        toTransform
          ? [{ transform: "translate3d(0px, 0px, 0) scale(1)" }, { transform: toTransform }]
          : [
              { transform: baseTransform, opacity: 1 },
              { transform: `${baseTransform} scale(0.96)`, opacity: 0.9 },
            ],
        { duration: 240, easing: "cubic-bezier(.4, 0, .2, 1)", fill: "forwards" },
      );
    }

    dAnim.onfinish = () => {
      closingRef.current = false;
      cancelAnims();
      if (dialog.open) dialog.close();
      setLightboxOpen(false);
      resetZoom();
    };
  }, [cancelAnims, computeOriginTransform, index, mode, offset.x, offset.y, resetZoom, zoom]);

  // Keep the browser Back gesture inside the artwork while the photo is open.
  useEffect(() => {
    function syncHistory() {
      if (history.state?.artbufinPhoto === artwork.slug) {
        if (!dialogRef.current?.open) openLightbox();
      } else if (dialogRef.current?.open) {
        closeLightbox();
      }
    }
    window.addEventListener("popstate", syncHistory);
    return () => window.removeEventListener("popstate", syncHistory);
  }, [artwork.slug, closeLightbox, openLightbox]);

  // Clamp offset so panning feels bounded and smooth
  const clampOffset = useCallback((nextZoom: number, x: number, y: number): Offset => {
    const { width, height } = stageSize.current;
    if (!width || nextZoom <= 1) return { x: 0, y: 0 };
    const maxX = Math.max(0, (width * nextZoom - width) / 2);
    const maxY = Math.max(0, (height * nextZoom - height) / 2);
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    };
  }, []);

  useEffect(() => {
    const photo = photoRef.current;
    if (!photo || !lightboxOpen) return;
    const observer = new ResizeObserver(([entry]) => {
      stageSize.current = entry.contentRect;
      setOffset((pos) => clampOffset(scale.current, pos.x, pos.y));
    });
    observer.observe(photo);
    return () => observer.disconnect();
  }, [clampOffset, lightboxOpen]);

  function doubleTap(x: number, y: number) {
    if (zoom > 1) return resetZoom();
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setZoom(2.2);
    setOffset(clampOffset(2.2, (bounds.left + bounds.width / 2 - x) * 1.2,
      (bounds.top + bounds.height / 2 - y) * 1.2));
  }

  const adjust = useCallback((delta: number) => {
    const next = Math.min(4, Math.max(1, zoom + delta));
    setZoom(next);
    setOffset((pos) => clampOffset(next, pos.x, pos.y));
  }, [clampOffset, zoom]);

  // Mouse wheel zoom on the lightbox stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !lightboxOpen) return;

    function onWheel(event: WheelEvent) {
      event.preventDefault();
      if (!event.deltaY || !el) return;
      const next = Math.min(4, Math.max(1, scale.current + (event.deltaY > 0 ? -.25 : .25)));
      const factor = next / scale.current;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      scale.current = next;
      setZoom(next);
      setOffset((pos) => clampOffset(next, x - (x - pos.x) * factor, y - (y - pos.y) * factor));
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [lightboxOpen, clampOffset]);

  // Lock viewport scroll on <html> (not <body>) so sticky header doesn't jump
  // when html has overflow-x: clip, and compensate scrollbar width.
  useLayoutEffect(() => {
    if (!lightboxOpen) return;
    const root = document.documentElement;
    const scrollbarW = window.innerWidth - root.clientWidth;
    const prevOverflow = root.style.overflow;
    const prevPaddingRight = root.style.paddingRight;
    root.style.overflow = "hidden";
    if (scrollbarW > 0) root.style.paddingRight = `${scrollbarW}px`;
    return () => {
      root.style.overflow = prevOverflow;
      root.style.paddingRight = prevPaddingRight;
    };
  }, [lightboxOpen]);

  function isOutsidePhoto(x: number, y: number) {
    const photo = photoRef.current;
    if (!photo) return true;
    const rect = photo.getBoundingClientRect();
    if (!rect.width || !rect.height) return true;
    let { left, top, width, height } = rect;
    if (photo.naturalWidth && photo.naturalHeight) {
      const naturalRatio = photo.naturalWidth / photo.naturalHeight;
      const boxRatio = width / height;
      if (naturalRatio > boxRatio) {
        const drawnH = width / naturalRatio;
        top += (height - drawnH) / 2;
        height = drawnH;
      } else if (naturalRatio < boxRatio) {
        const drawnW = height * naturalRatio;
        left += (width - drawnW) / 2;
        width = drawnW;
      }
    }
    return x < left || x > left + width || y < top || y > top + height;
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    draggedRef.current = false;
    if (event.pointerType === "touch") return; // handled by touch events for pinch + swipe
    if (zoom <= 1 || isOutsidePhoto(event.clientX, event.clientY)) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) {
      if (event.pointerType !== "touch") {
        event.currentTarget.classList.toggle("is-backdrop", isOutsidePhoto(event.clientX, event.clientY));
      }
      return;
    }
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    if (Math.hypot(dx, dy) > 5) draggedRef.current = true;
    setOffset(clampOffset(zoom, dragRef.current.ox + dx, dragRef.current.oy + dy));
  }

  function onPointerUp() {
    dragRef.current = null;
  }

  function onStageClick(event: React.MouseEvent<HTMLDivElement>) {
    const moved = draggedRef.current || touchMovedRef.current;
    draggedRef.current = false;
    touchMovedRef.current = false;
    if (moved) return;
    if (isOutsidePhoto(event.clientX, event.clientY)) closeLightbox();
  }

  function getTouchDist(touches: React.TouchList) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  function pinchCenter(touches: React.TouchList) {
    const bounds = stageRef.current!.getBoundingClientRect();
    return {
      x: (touches[0].clientX + touches[1].clientX) / 2 - bounds.left - bounds.width / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2 - bounds.top - bounds.height / 2,
    };
  }

  function onTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchMovedRef.current = event.touches.length === 2;
    if (event.touches.length === 2) {
      lastTap.current = null;
      pinchRef.current = { dist: Math.max(1, getTouchDist(event.touches)), zoom, offset, point: pinchCenter(event.touches) };
      dragRef.current = null;
      swipeStartRef.current = null;
    } else if (event.touches.length === 1) {
      const t = event.touches[0];
      swipeStartRef.current = { x: t.clientX, y: t.clientY };
      if (zoom > 1 && !isOutsidePhoto(t.clientX, t.clientY)) {
        dragRef.current = { x: t.clientX, y: t.clientY, ox: offset.x, oy: offset.y };
      }
    }
  }

  function onTouchMove(event: React.TouchEvent<HTMLDivElement>) {
    if (event.touches.length === 2 && pinchRef.current) {
      touchMovedRef.current = true;
      const dist = getTouchDist(event.touches);
      const ratio = dist / pinchRef.current.dist;
      const next = Math.max(1, Math.min(4, pinchRef.current.zoom * ratio));
      setZoom(next);
      const start = pinchRef.current;
      const center = pinchCenter(event.touches);
      const factor = next / start.zoom;
      setOffset(clampOffset(next,
        center.x - (start.point.x - start.offset.x) * factor,
        center.y - (start.point.y - start.offset.y) * factor,
      ));
    } else if (event.touches.length === 1) {
      const t = event.touches[0];
      if (swipeStartRef.current && Math.hypot(t.clientX - swipeStartRef.current.x, t.clientY - swipeStartRef.current.y) > 10) {
        touchMovedRef.current = true;
      }
      if (dragRef.current && zoom > 1) {
        const dx = t.clientX - dragRef.current.x;
        const dy = t.clientY - dragRef.current.y;
        setOffset(clampOffset(zoom, dragRef.current.ox + dx, dragRef.current.oy + dy));
      }
    }
  }

  function onTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    touchTime.current = performance.now();
    if (event.touches.length === 1 && pinchRef.current) {
      const finger = event.touches[0];
      dragRef.current = { x: finger.clientX, y: finger.clientY, ox: offset.x, oy: offset.y };
      pinchRef.current = null;
      return;
    }
    pinchRef.current = null;
    dragRef.current = null;
    if (swipeStartRef.current && event.changedTouches.length === 1) {
      const { clientX: x, clientY: y } = event.changedTouches[0];
      const dx = x - swipeStartRef.current.x;
      const dy = y - swipeStartRef.current.y;
      const tap = lastTap.current;
      lastTap.current = null;
      if (Math.hypot(dx, dy) < 12) {
        if (!isOutsidePhoto(x, y)) {
          const time = performance.now();
          if (tap && time - tap.time < 320 && Math.hypot(tap.x - x, tap.y - y) < 36) {
            doubleTap(x, y);
          } else {
            lastTap.current = { time, x, y };
          }
        }
      } else if (zoom <= 1 && gallery.length > 1 && Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
        move(dx < 0 ? 1 : -1);
      } else if (zoom <= 1 && dy > Math.max(74, Math.abs(dx) * 1.7)) {
        closeLightbox();
      }
    }
    swipeStartRef.current = null;
  }

  return (
    <div className={`detail-viewer ${isPainting ? "is-painting" : "is-digital"}`}>
      {!isPainting && gallery.length > 1 && (
        <div className="detail-mode-switch" role="group" aria-label="Режим просмотра серии">
          <button
            type="button"
            className={`mode-tab ${mode === "single" ? "is-active" : ""}`}
            aria-pressed={mode === "single"}
            onClick={() => setMode("single")}
          >
            <span>Один кадр</span>
            <BrushStroke variant="short" className="mode-brush" />
          </button>
          <span className="dir-sep" aria-hidden="true" />
          <button
            type="button"
            className={`mode-tab ${mode === "strip" ? "is-active" : ""}`}
            aria-pressed={mode === "strip"}
            onClick={() => setMode("strip")}
          >
            <span>Вся серия</span>
            <BrushStroke variant="short" className="mode-brush" />
          </button>
        </div>
      )}

      {mode === "single" || gallery.length === 1 ? (
        <>
          <div className="detail-main-frame" {...swipe} style={{ "--frame-ar": gallery[0].width / gallery[0].height } as React.CSSProperties}>
            <button
              type="button"
              className="detail-main-btn"
              onClick={(event) => openLightbox(index, event.currentTarget)}
              aria-label={`Увеличить изображение «${title}»`}
            >
              <AlbumImage index={index} frames={gallery} />
              <span className="detail-zoom-hint" aria-hidden="true">
                Увеличить
              </span>
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="detail-thumbs" role="group" aria-label="Дополнительные виды и фрагменты">
              {gallery.map((frame, i) => {
                const active = i === index;
                return (
                  <button
                    key={frame.src}
                    type="button"
                    className={`detail-thumb-btn ${active ? "is-active" : ""}`}
                    aria-label={frame.label ? `${frame.label}: ${frame.alt}` : frame.alt}
                    aria-pressed={active}
                    onClick={() => setIndex(i)}
                  >
                    <span className="detail-thumb-frame" style={{ aspectRatio: `${frame.width} / ${frame.height}` }}>
                      <Image
                        src={frame.src}
                        alt=""
                        width={frame.width}
                        height={frame.height}
                        sizes="140px"
                        className="detail-thumb-img"
                      />
                    </span>
                    {active && (
                      <BrushStroke
                        variant="underline"
                        className="detail-thumb-brush"
                        draw
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <div className="detail-series-strip">
          {gallery.map((frame, i) => (
            <button
              key={frame.src}
              type="button"
              className="detail-series-item"
              onClick={(event) => openLightbox(i, event.currentTarget)}
              aria-label={`Открыть кадр ${i + 1} «${title}»`}
            >
              <span className="detail-series-num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Image
                src={frame.src}
                alt={frame.alt}
                width={frame.width}
                height={frame.height}
                sizes="(max-width: 900px) 92vw, 54vw"
                className="detail-series-img"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Zoomable Lightbox */}
      <dialog
        ref={dialogRef}
        className="zoom-lightbox"
        aria-label={title}
        onCancel={(event) => {
          event.preventDefault();
          closeLightbox();
        }}
        onClose={() => {
          if (dialogRef.current?.open) return;
          if (history.state?.artbufinPhoto === artwork.slug) history.back();
          closingRef.current = false;
          cancelAnims();
          setLightboxOpen(false);
          resetZoom();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeLightbox();
        }}
        onKeyDown={(event) => {
          if (["ArrowRight", "ArrowLeft", "+", "=", "-", "0"].includes(event.key)) event.preventDefault();
          if (event.key === "0") resetZoom();
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "+" || event.key === "=") adjust(.5);
          if (event.key === "-") adjust(-.5);
        }}
      >
        <div className="lightbox-topbar">
          <p className="lightbox-title">
            {title}
            {current.label ? ` — ${current.label}` : ""}
          </p>
          <div className="lightbox-tools">
            <button
              type="button"
              className="lightbox-tool-btn"
              onClick={() => adjust(-.5)}
              aria-label="Уменьшить масштаб"
              disabled={zoom <= 1}
            >
              −
            </button>
            <button type="button" className="lightbox-zoom-pct" disabled={zoom === 1}
              aria-label="Вернуть исходный масштаб" title="Вернуть исходный масштаб" onClick={resetZoom}>
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="lightbox-tool-btn"
              onClick={() => adjust(.5)}
              aria-label="Увеличить масштаб"
              disabled={zoom >= 4}
            >
              +
            </button>
            <button
              type="button"
              className="lightbox-close-btn"
              onClick={closeLightbox}
              aria-label="Закрыть просмотр"
            >
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className={`lightbox-stage ${zoom > 1 ? "is-zoomed" : ""}`}
          onClick={onStageClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={(event) => event.currentTarget.classList.remove("is-backdrop")}
          onDoubleClick={(event) => {
            if (performance.now() - touchTime.current > 500 && !isOutsidePhoto(event.clientX, event.clientY)) {
              doubleTap(event.clientX, event.clientY);
            }
          }}
          onTouchCancel={() => {
            dragRef.current = pinchRef.current = swipeStartRef.current = lastTap.current = null;
          }}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- Direct img prevents srcset refetch jumps during 4x zoom/pan */}
          <img
            ref={photoRef}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            draggable={false}
            className="lightbox-img"
            style={{
              transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
            }}
          />
        </div>

        <div className="lightbox-bottombar">
          {gallery.length > 1 ? (
            <>
              <button
                type="button"
                className="stage-arrow-btn"
                onClick={() => move(-1)}
                aria-label="Предыдущий кадр"
              >
                <Arrow direction="left" />
              </button>
              <span className="stage-counter" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                className="stage-arrow-btn"
                onClick={() => move(1)}
                aria-label="Следующий кадр"
              >
                <Arrow direction="right" />
              </button>
            </>
          ) : (
            <span className="lightbox-hint">
              <span className="hint-desktop">Двойной клик — масштаб · Esc — закрыть</span>
              <span className="hint-touch">Двойное касание — масштаб · Смахните вниз, чтобы закрыть</span>
            </span>
          )}
        </div>
      </dialog>
    </div>
  );
}
