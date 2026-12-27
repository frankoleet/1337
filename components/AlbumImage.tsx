"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import type { GalleryFrame } from "@/types/artwork";

/** Keep the visible frame in place until the exact file used by the viewer is decoded. */
export function AlbumImage({ frames, index }: { frames: GalleryFrame[]; index: number }) {
  const [visible, setVisible] = useState(index);
  const [outgoing, setOutgoing] = useState<number[]>([]);
  const target = frames[index];

  useEffect(() => {
    if (visible === index) return;
    let cancelled = false;
    const image = new window.Image();
    image.src = target.src;
    function commit() {
      if (cancelled || !image.naturalWidth) return;
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setOutgoing((old) => [...old.filter((i) => i !== index && i !== visible), visible]);
      }
      setVisible(index);
    }
    image.decode().then(commit, commit);
    return () => { cancelled = true; };
  }, [index, target.src, visible]);

  const count = frames.length;
  const neighbors = [(index + count - 1) % count, (index + 1) % count];

  return frames.map((frame, i) => {
    const current = visible === i;
    if (!current && i !== index && !outgoing.includes(i) && !neighbors.includes(i)) return null;
    return (
      <span key={frame.src} className={`album-layer ${current ? "is-current" : ""}`}
        onTransitionEnd={(event) => {
          if (!current && event.propertyName === "opacity" && event.target === event.currentTarget) {
            setOutgoing((old) => old.filter((n) => n !== i));
          }
        }}
        aria-hidden={!current} style={{ "--art-ar": frame.width / frame.height } as CSSProperties}>
        <Image src={frame.src} alt={current ? frame.alt : ""} width={frame.width} height={frame.height}
          loading="eager" fetchPriority={i === index ? "high" : "low"} unoptimized draggable={false}
          className="album-img" />
      </span>
    );
  });
}
