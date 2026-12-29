import { useEffect, useRef, type MouseEvent, type TouchEvent as ReactTouchEvent } from "react";

export function useSwipe<T extends HTMLElement>(move: (delta: number) => void, enabled = true) {
  const ref = useRef<T>(null);
  const suppressClick = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target || !enabled) return;

    // Stop horizontal momentum from swallowing the next tap. Keep page scroll and pinch zoom.
    function handleMove(event: TouchEvent) {
      if (!start.current || event.touches.length !== 1 || !event.cancelable) return;
      const point = event.touches[0];
      const dx = Math.abs(point.clientX - start.current.x);
      const dy = Math.abs(point.clientY - start.current.y);
      if (dx > Math.max(6, dy * 1.5)) event.preventDefault();
    }

    target.addEventListener("touchmove", handleMove, { passive: false });
    return () => target.removeEventListener("touchmove", handleMove);
  }, [enabled]);

  return {
    ref,
    onClickCapture(event: MouseEvent) {
      if (!suppressClick.current || event.detail === 0) return;
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
    onTouchStart(event: ReactTouchEvent) {
      suppressClick.current = false;
      const point = event.touches[0];
      start.current = enabled && event.touches.length === 1
        ? { x: point.clientX, y: point.clientY }
        : null;
    },
    onTouchCancel() {
      start.current = null;
    },
    onTouchEnd(event: ReactTouchEvent) {
      if (!start.current) return;
      const point = event.changedTouches[0];
      const dx = point.clientX - start.current.x;
      const dy = point.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
        suppressClick.current = true;
        move(dx < 0 ? 1 : -1);
      }
    },
  };
}
