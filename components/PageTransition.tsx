"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { hasPendingCover } from "./albumTransition";

const EXIT_MS = 220;
const ENTER_MS = 420;
const SAFETY_MS = 1800;

function prefersReducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const prevPathname = useRef(pathname);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const pendingRef = useRef<string | null>(null);
  const contentAnimRef = useRef<Animation | null>(null);
  const lineAnimRef = useRef<Animation | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const clearSafetyTimer = () => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  useLayoutEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;
      if (anchor.closest(".stage-art-link, .stage-detail-link")) return;

      let url: URL;
      try {
        url = new URL(anchor.href, location.href);
      } catch {
        return;
      }

      if (url.protocol !== "http:" && url.protocol !== "https:") return;
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return;

      const el = wrapperRef.current;
      if (!el || !el.animate || prefersReducedMotion()) return;

      const target = `${url.pathname}${url.search}${url.hash}`;
      event.preventDefault();

      if (pendingRef.current === target) return;
      pendingRef.current = target;
      clearSafetyTimer();
      router.prefetch(target);

      contentAnimRef.current?.cancel();
      lineAnimRef.current?.cancel();

      const exitAnim = el.animate(
        [
          { opacity: 1, transform: "translateY(0px)" },
          { opacity: 0, transform: "translateY(-10px)" },
        ],
        {
          duration: EXIT_MS,
          easing: "cubic-bezier(.4, 0, .6, 1)",
          fill: "forwards",
        },
      );
      contentAnimRef.current = exitAnim;

      const line = lineRef.current;
      if (line?.animate) {
        lineAnimRef.current = line.animate(
          [
            { opacity: 0.9, transform: "scaleX(0)" },
            { opacity: 0.9, transform: "scaleX(0.72)" },
          ],
          {
            duration: EXIT_MS + 180,
            easing: "cubic-bezier(.22, 1, .36, 1)",
            fill: "forwards",
          },
        );
      }

      exitAnim.finished.then(
        () => {
          if (pendingRef.current !== target) return;
          router.push(target);
        },
        () => {},
      );

      safetyTimerRef.current = window.setTimeout(() => {
        if (pendingRef.current !== target) return;
        pendingRef.current = null;
        contentAnimRef.current?.cancel();
        lineAnimRef.current?.cancel();
        contentAnimRef.current = null;
        lineAnimRef.current = null;
        safetyTimerRef.current = null;
      }, SAFETY_MS);
    }

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearSafetyTimer();
    };
  }, [router]);

  useLayoutEffect(() => {
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;
    pendingRef.current = null;
    clearSafetyTimer();

    contentAnimRef.current?.cancel();
    contentAnimRef.current = null;

    const el = wrapperRef.current;
    const line = lineRef.current;
    if (!el || !el.animate || prefersReducedMotion()) {
      lineAnimRef.current?.cancel();
      lineAnimRef.current = null;
      return;
    }

    if (line?.animate && lineAnimRef.current) {
      const currentScale = getComputedStyle(line).transform;
      lineAnimRef.current.cancel();
      const finishLine = line.animate(
        [
          { opacity: 0.9, transform: currentScale === "none" ? "scaleX(0.72)" : currentScale },
          { opacity: 0.9, transform: "scaleX(1)", offset: 0.55 },
          { opacity: 0, transform: "scaleX(1)" },
        ],
        {
          duration: 340,
          easing: "cubic-bezier(.22, 1, .36, 1)",
        },
      );
      lineAnimRef.current = finishLine;
      finishLine.finished.then(
        () => {
          if (lineAnimRef.current === finishLine) lineAnimRef.current = null;
        },
        () => {},
      );
    } else {
      lineAnimRef.current?.cancel();
      lineAnimRef.current = null;
    }

    if (hasPendingCover(el)) return;

    const enterAnim = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ],
      {
        duration: ENTER_MS,
        easing: "cubic-bezier(.22, 1, .36, 1)",
      },
    );
    contentAnimRef.current = enterAnim;

    return () => {
      if (contentAnimRef.current === enterAnim) {
        enterAnim.cancel();
        contentAnimRef.current = null;
      }
    };
  }, [pathname]);

  return (
    <>
      <div ref={lineRef} className="page-transition-line" aria-hidden="true" />
      <div ref={wrapperRef} className="page-transition">
        {children}
      </div>
    </>
  );
}
