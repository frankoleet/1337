"use client";

import { useId, useState } from "react";
import type { Artwork } from "@/types/artwork";
import { formatDimensions } from "@/data/artworks";

const finishes = [
  ["Лён", "#e5dccb"],
  ["Шалфей", "#99a18e"],
  ["Глина", "#b57f67"],
  ["Сланец", "#495966"],
  ["Графит", "#343432"],
] as const;

// One SVG unit represents one centimetre. The artwork is shown without cropping.
export function WallPreview({ artwork }: { artwork: Artwork }) {
  const [wall, setWall] = useState(300);
  const [tone, setTone] = useState(0);
  const [open, setOpen] = useState(false);
  const id = useId();
  const { title, image } = artwork;
  if (!artwork.width || !artwork.height) return null;
  // Some measurements are listed short side first even for a landscape canvas.
  const cover = artwork.gallery[0];
  const landscape = cover.width > cover.height;
  const [width, height] = landscape === (artwork.width > artwork.height)
    ? [artwork.width, artwork.height] : [artwork.height, artwork.width];
  // Hold the viewport ratio constant so dragging the slider never moves it.
  const sceneHeight = wall * 0.95;
  const [name, color] = finishes[tone];
  return (
    <details className="wall-preview" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.35" fill="none" aria-hidden="true">
          <path d="M6 2.5h12v10H6zM2 17h20M4 17v5m16-5v5M9 9l2-2 2 2 2-2" />
        </svg>
        Посмотреть на стене
        <span aria-hidden="true" className="wall-plus" />
      </summary>
      {open && <div className="wall-body">
        <svg className="wall-scene" role="img" aria-label={`«${title}», ${formatDimensions(artwork)} на стене шириной ${wall} см`}
          viewBox={`${-wall / 2} ${128 - sceneHeight / 2} ${wall} ${sceneHeight}`} style={{ backgroundColor: color }}>
          <defs>
            <linearGradient id={id+"light"} x1="0" y1="0" x2="1" y2="0.45">
              <stop stopColor="#ffffed" stopOpacity=".36" />
              <stop offset=".45" stopColor="#ffffef" stopOpacity=".02" />
              <stop offset="1" stopColor="#20150e" stopOpacity=".19" />
            </linearGradient>
            <linearGradient id={id+"wood"} x1="0" x2=".95" y1=".2" y2=".22">
              <stop stopColor="#956645" /><stop offset=".45" stopColor="#754b34"/><stop offset=".8" stopColor="#69412d"/><stop offset="1" stopColor="#4a2f22"/>
            </linearGradient>
            <linearGradient id={id+"clay"}>
              <stop stopColor="#bfab96" /><stop offset=".2" stopColor="#f3e5ce" /><stop offset=".48" stopColor="#d2bda3"/><stop offset="1" stopColor="#705545"/>
            </linearGradient>
            <pattern id={id+"slats"} width="2.6" height="30" patternUnits="userSpaceOnUse">
              <path stroke="#221409" opacity=".55" strokeWidth=".8" d="M.5 0v30" />
              <path stroke="#d7a878" opacity=".5" strokeWidth=".5" d="M1.3 0v30" />
            </pattern>
            <filter id={id+"soft"} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3.4" />
            </filter>
          </defs>
          <path d="M-250 224h500v130h-500z" fill="#ab8f74"/>
          <path d="M-250 219h500v6h-500z" fill="#dfd7ca" />
          <path d="M-250 225h500" stroke="#625343" strokeWidth="1" />
          <path d="M-126 -110h68L-209 235h-68zM-48 -110h18l-151 345h-18z" fill="#fff4ce" opacity=".17" />
          <path d="M-230 -110h460v470h-460z" fill={`url(#${id}light)`}/>
          <g filter={`url(#${id}soft)`} fill="#24150b" opacity=".34">
            <ellipse cy="229" cx="3" rx="85" ry="4" />
            <rect x="-70" y="160" width="153" height="53" />
            <rect x={-width/2 + 2.8} y={76 - height/2 + 4} width={width} height={height} />
          </g>
          <image href={image} x={-width/2} y={76-height/2} width={width} height={height} preserveAspectRatio="xMidYMid meet" />
          <path d="M-68 200h3l-1 30h-2zM65 200h3v30h-2z" fill="#2b2019"/>
          <rect x="-75" y="151" width="150" height="54" fill={`url(#${id}wood)`}/>
          <rect x="-73.5" y="153" width="147" height="50" fill={`url(#${id}slats)`}/>
          <path d="M0 153v50M-75 152h150" stroke="#392418" strokeWidth=".9"/>
          <path d="M-75 151h150" stroke="#c48a60" />
          <g transform="translate(-55 151)">
            <g stroke="#45392e" strokeWidth=".58" fill="none">
              <path d="M0-14q-2-26-21-42m19 28q-6-11-20-13m10-4-2-12M2-18q2-23 12-31M6-35l-2-10"/>
            </g>
            <g fill="#50593c">
              <path d="M-19-53q-6-1-8-9 8 1 8 9M-15-47q-9 0-10-5 7-1 10 5M-14-52q-5-7-1-12 3 6 1 12M-17-40q-8 2-11-4 6-1 11 4M9-43q2-10 11-10-3 7-11 10M7-36q4-8 12-6-3 6-12 6M4-40q-6-5-3-12 6 5 3 12M-6-32q-8 1-13-4 8-1 13 4"/>
            </g>
            <path d="M-5 0C-14-9-3-12-3-19V-24H3V-19C3-12 14-9 5 0Z" fill={`url(#${id}clay)`}/>
          </g>
          <path d="M30 149h30m-25-4h24" stroke="#402d22" strokeWidth="3.6"/>
          <path d="M32 149h28m-23-4h22" stroke="#d5c7aa" strokeWidth="2.6"/>
          <path d="M40 134h17q-2 9-8 9t-9-9" fill="#614430" />
        </svg>
        <div className="wall-options">
          <h3>«{title}» <em>{formatDimensions(artwork)}</em></h3>
          <label>
            Ширина стены <output>{wall} см</output>
            <input type="range" min="220" max="440" step="10" value={wall}
              aria-label="Ширина стены" aria-valuetext={`${wall} см`}
              onChange={(event) => setWall(Number(event.target.value))} />
          </label>
          <div className="wall-tones" role="group" aria-label="Цвет стены">
            <span>Цвет стены</span><span>{name}</span>
            <div>{finishes.map(([label, value], i) => (
              <button key={label} type="button" title={label} aria-label={label} aria-pressed={i === tone} onClick={() => setTone(i)}>
                <span style={{ backgroundColor: value }} />
              </button>
            ))}</div>
          </div>
          <p>Для сравнения ширина комода — 150 см. Масштаб примерный, без учёта толщины рамы.</p>
        </div>
      </div>}
    </details>
  );
}
