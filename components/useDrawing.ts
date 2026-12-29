"use client";

import { useLayoutEffect, useRef } from "react";

/** All paths share one timeline. A pale imprint remains beneath the next pass. */
export function useDrawing(enabled: boolean, delay = 0, cycle = 4000) {
  const ref = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || !enabled || !svg.animate) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    let inView = false;

    function start(node: Element, frames: Keyframe[], once = false) {
      const animation = node.animate(frames, {
        duration: cycle,
        delay,
        iterations: once ? 1 : Infinity,
        fill: "both",
      });
      animations.push(animation);
    }

    function draw(root: SVGSVGElement) {
      root.querySelectorAll<SVGPathElement>("[data-start]").forEach((path) => {
        const from = Number(path.dataset.start) / cycle;
        const to = from + Number(path.dataset.duration) / cycle;
        start(path, [
          { strokeDashoffset: "1.05", offset: 0 },
          { strokeDashoffset: "1.05", offset: from, easing: "cubic-bezier(.32,.08,.48,1)" },
          { strokeDashoffset: "0", offset: to },
          { strokeDashoffset: "0", offset: 1 },
        ]);
      });
      const ghost = root.querySelector("[data-ghost]");
      const imprint = root.querySelector("[data-dab]") ? 0.64 : 0.34;
      if (ghost) start(ghost, [
        { opacity: 0, offset: 0 },
        { opacity: 0, offset: 1720 / cycle },
        { opacity: imprint, offset: 2400 / cycle },
        { opacity: imprint, offset: 1 },
      ], true);
      const ink = root.querySelector("[data-ink]");
      if (ink) start(ink, [
        { opacity: 1, offset: 0 },
        { opacity: 1, offset: 1 - 360 / cycle, easing: "ease-in-out" },
        { opacity: 0, offset: 1 },
      ]);
      const dab = root.querySelector("[data-dab]");
      if (dab) start(dab, [
        { opacity: 0, transform: "scale(.58)", offset: 0 },
        { opacity: 0, transform: "scale(.58)", offset: 1320 / cycle, easing: "ease-out" },
        { opacity: 1, transform: "scale(1)", offset: 1540 / cycle },
        { opacity: 1, transform: "scale(1)", offset: 1 },
      ]);
    }

    function stop() {
      animations.splice(0).forEach((animation) => animation.cancel());
    }

    function sync() {
      if (reduced.matches) return stop();
      const running = inView && !document.hidden;
      if (!animations.length && running && svg) draw(svg);
      for (const animation of animations) {
        if (animation.playState === "finished") continue;
        if (running) animation.play();
        else animation.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    if (!reduced.matches) draw(svg);
    sync();
    observer.observe(svg);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, [enabled, delay, cycle]);

  return ref;
}
