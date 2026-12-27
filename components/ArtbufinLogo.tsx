"use client";

import { useId } from "react";
import Link from "next/link";
import { useDrawing } from "./useDrawing";
import styles from "./ArtbufinLogo.module.css";

// Filled nib contours retain the changing pressure, the centre lines guide the pen.
const strokes = [
  {
    guide: "M2 62 Q25 25 51 3 Q33 42 34 55",
    shape: "M.3 62Q3 56 7 52C16 38 39 9 49.7 2.6Q53 1 51.1 5.2C44 20 33 46 34.9 53.2L35.8 52.4Q32 60 32.5 51.4C33.1 40 43.4 15.6 47.8 7.2C34 19.7 17.7 39.6 4.2 61.2L1 63.4Z",
    time: 245,
  },
  {
    guide: "M4 43 Q26 34 46 30",
    shape: "M3 42.1L8.6 40.6 7.3 41.6Q22 34.4 47 29.9L42 31.6 44.2 31.5C27 36 11.5 41 4 45Z",
    time: 95,
  },
  {
    guide: "M50 29L44 47 Q57 25 64 29 L68 31",
    shape: "M49.1 29.8Q53 25 51 31L47 40C51 34 56 28.8 59 27.8C63 26.3 61 32 68.3 29.8C62 34.2 61.4 29 59.3 30C53 33 48.2 40 45 47.2L42.9 47.7C43 44 47 34 49.1 29.8Z",
    time: 121,
  },
  {
    guide: "M79 14Q66 35 68 41Q71 42 87 27",
    shape: "M78.5 12.9L80.4 14C76.9 20.6 68.5 34.8 69.3 39.7Q71 41.2 87 27C77.4 37.2 72.3 43.1 68.6 42.5C64.3 42.2 67.8 32.6 70 28Z",
    time: 112,
  },
  {
    guide: "M66 32L87 24",
    shape: "M65.5 30.4Q74.8 26.2 88.4 23.4L85 25.5 80 26.3 81 26.5 66.4 33.3Z",
    time: 65,
  },
  {
    guide: "M87 30C118 -7 105 -1 95 13Q74 49 95 34C104 23 89 22 92 28Q99 31 110 24",
    shape: "M85 31C106 11 108 -2 98.4 9.8C92 18.5 82.2 37.3 87.5 36.5C92 35.7 98.5 27.6 95 25.6C92.4 24 90 30 101 26.9L111 23.5C108 27 90 32 91 26.4C92 21.7 102.6 23 98.5 30.1C95.8 35.4 85 42.3 83.8 36.7C82 29 98.5 -4.1 105.7 2.6Q111.3 7.1 85 31Z",
    time: 185,
  },
  {
    guide: "M110 24C100 40 115 29 121 23Q112 42 130 25",
    shape: "M109.6 23.1Q113.5 22 110.9 25.2C102 39.1 118.3 25.1 120.6 22.7Q124.3 21.6 121 26.1C112 41 127 26 131.5 24.4C127 28.8 111.7 43.1 117 28C103 40.5 102 32 109.6 23.1Z",
    time: 108,
  },
  {
    guide: "M146 13C155 -5 135 6 125 34Q121 51 108 65L131 26",
    shape: "M144.7 12C152 -3 138.2 5 129.4 25.7C125.3 35 125.6 46.3 108.1 65.9L107 65C116 48 131.9 15 141 5.8C147.8 -.1 152.1 5.3 146.7 13.8ZM122.7 40L112.8 57.8Q119 49.4 122.7 40Z",
    time: 172,
  },
  {
    guide: "M121 33C130 29 139 24 148 24",
    shape: "M120.3 32C126 28.1 141 23.8 148.8 23.4L145 25.4Q132 27.7 122.3 34Z",
    time: 64,
  },
  {
    guide: "M148 24Q136 42 157 25",
    shape: "M147.4 22.3Q151 22.5 148.4 26.1C140 39.6 153.4 26.7 159 24.5C151 31.4 136.1 43.5 145.5 26.3Z",
    time: 68,
  },
  { guide: "M154 14L151 17", shape: "M150.7 16.6Q154 10.4 155 14.4L152.3 17.5Z", time: 36 },
  {
    guide: "M162 20L156 32C177 4 162 37 180 29Q213 17 210 22",
    shape: "M161.7 18.6Q164 17.7 162.7 21.4L159.9 26.3C165 21 171.3 16.7 171.7 22.6C171.5 29 174.8 29.6 179 28.5C190.6 24.3 210.2 17 211.5 20.7Q211.9 22 208.6 22.7C212 18.8 195 24.2 180 30C173 32.7 169 31.5 168.9 22.9C169 19 159 29 157.4 32L154.9 32.2Q156.5 26 161.7 18.6Z",
    time: 134,
  },
];

const passes = strokes.map(({ guide, time }, index) => ({
  guide, time, start: strokes.slice(0, index).reduce((sum, pen) => sum + pen.time, 0),
}));

type ArtbufinLogoProps = {
  height?: number;
  animate?: boolean;
  asMark?: boolean;
  className?: string;
  onNavigate?: () => void;
};

export function ArtbufinLogo({ height, animate = false, asMark = false, className = "", onNavigate }: ArtbufinLogoProps) {
  const id = useId();
  const ref = useDrawing(animate, 0, 10000);
  const mark = (
    <svg ref={ref} aria-hidden="true" className={`${styles.svg} ${className}`}
      viewBox="0 0 236 67" style={{ height }}>
      <defs>
        <g id={`${id}-signature`} fill="currentColor" fillRule="evenodd">
          {strokes.map(({ shape }) => <path d={shape} key={shape} />)}
          <path opacity=".54" d="M7 53L27 27 14 45ZM5 45L39 32 19 39ZM31.4 53Q33 39 43 19L35 40ZM109 60L126 33 114 54Z" />
        </g>
        <g id={`${id}-red`} fill="var(--accent)">
          <path d="M218.5 29L220 26 219 25 223 22 224 19 226 19.9 230 17.5 231 18.6 233 18 234 21 235 21 234 23 235.4 24 230 26.6 229 28 227 28 221 32.6 218.3 31.6 219.6 29Z"/>
          <path d="M220 28L232 19 226 25ZM224 29L234 22 230 26Z" fill="#ff6931" opacity=".75" />
        </g>
        <mask id={`${id}-trace`} maskUnits="userSpaceOnUse" x="0" y="0" width="236" height="67">
          {passes.map(({ guide, start, time }) => (
            <path key={guide} d={guide} stroke="white" strokeWidth="7" fill="none"
              strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1 2"
              data-start={start} data-duration={time} />
          ))}
        </mask>
      </defs>
      {animate && <g data-ghost="" opacity="0">
        <use href={`#${id}-signature`} />
        <use href={`#${id}-red`} />
      </g>}
      <g data-ink="">
        <use href={`#${id}-signature`} mask={animate ? `url(#${id}-trace)` : undefined} />
        <use data-dab="" href={`#${id}-red`} className={styles.dab} />
      </g>
    </svg>
  );

  return asMark ? <div role="img" aria-label="Artbufin">{mark}</div> :
    <Link href="/" onClick={onNavigate} aria-label="Artbufin — на главную" className="brand-link">{mark}</Link>;
}
