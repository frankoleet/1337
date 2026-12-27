"use client";

import { useEffect } from "react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  useEffect(() => {
    function syncTheme(event: StorageEvent) {
      if (event.key === "artbufin-theme") {
        document.documentElement.dataset.theme =
          event.newValue === "dark" ? "dark" : "light";
      }
    }
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("artbufin-theme", next);
    } catch {
      // Storage may be unavailable in private browsing contexts.
    }
  }

  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggle}
      aria-label="Переключить светлую и тёмную тему"
      title="Сменить тему"
    >
      <svg
        aria-hidden="true"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className="sun">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2m0 15v2M5.28 5.28l1.42 1.42m10.6 10.6 1.42 1.42M2.5 12h2m15 0h2M6.7 17.3l-1.42 1.42M18.72 5.28l-1.42 1.42" />
        </g>
        <path
          className="moon"
          d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a7 7 0 1 0 11 11Z"
        />
      </svg>
    </button>
  );
}
