"use client";

import { useDrawing } from "./useDrawing";
import { useId } from "react";
import type { SketchId } from "@/types/artwork";
import styles from "./PencilSketch.module.css";

type Stroke = {
  d: string;
  w?: number;
  o?: number;
  /** delay in ms */
  t: number;
  /** duration in ms */
  dur?: number;
};

type SketchDef = {
  viewBox: string;
  seed: number;
  scale: number;
  strokes: Stroke[];
};

type RasterSketchId =
  | "hand"
  | "mask"
  | "window"
  | "profile"
  | "sunset"
  | "jellyfish"
  | "guitar"
  | "moon"
  | "spiral"
  | "doll"
  | "squid";

type SvgSketchId = Exclude<SketchId, RasterSketchId>;

const RASTER_SKETCHES: Record<RasterSketchId, { src: string; width: number; height: number }> = {
  hand: { src: "/assets/sketches/hand.png", width: 760, height: 475 },
  mask: { src: "/assets/sketches/mask.png", width: 705, height: 760 },
  window: { src: "/assets/sketches/window.png", width: 495, height: 680 },
  profile: { src: "/assets/sketches/profile.png", width: 760, height: 570 },
  sunset: { src: "/assets/sketches/sunset.png", width: 760, height: 450 },
  jellyfish: { src: "/assets/sketches/jellyfish.png", width: 699, height: 760 },
  guitar: { src: "/assets/sketches/guitar.png", width: 446, height: 673 },
  moon: { src: "/assets/sketches/moon.png", width: 643, height: 656 },
  spiral: { src: "/assets/sketches/spiral.png", width: 740, height: 760 },
  doll: { src: "/assets/sketches/doll.png", width: 556, height: 689 },
  squid: { src: "/assets/sketches/squid.png", width: 760, height: 531 },
};

function isRasterSketch(sketch: SketchId): sketch is RasterSketchId {
  return sketch in RASTER_SKETCHES;
}

const SKETCHES: Record<SvgSketchId, SketchDef> = {
  // 1. Ветры Востока — open folding fan with sakura branch & delicate helper lines
  fan: {
    viewBox: "10 15 182 121",
    seed: 14,
    scale: 1.55,
    strokes: [
      // Subtle diagonal construction lines
      { d: "M18 54 L66 16", w: 0.65, o: 0.32, t: 0, dur: 190 },
      { d: "M12 104 L30 68", w: 0.6, o: 0.28, t: 30, dur: 140 },
      { d: "M66 126 L118 98", w: 0.6, o: 0.26, t: 50, dur: 160 },
      { d: "M138 92 L182 78", w: 0.6, o: 0.26, t: 70, dur: 140 },
      { d: "M34 114 L78 96", w: 0.55, o: 0.26, t: 90, dur: 140 },
      // Outer fan arc & side guards
      { d: "M22 101 L109 113", w: 1.85, o: 0.85, t: 100, dur: 220 },
      { d: "M22 103 L109 114", w: 0.9, o: 0.48, t: 140, dur: 180 },
      { d: "M109 113 L179 49", w: 1.75, o: 0.85, t: 160, dur: 220 },
      { d: "M111 114 L183 48", w: 0.8, o: 0.42, t: 190, dur: 170 },
      {
        d: "M22 101 C30 74 44 54 64 38 C86 24 109 19 130 22 C152 24 166 36 179 49",
        w: 1.2,
        o: 0.78,
        t: 220,
        dur: 300,
      },
      // Inner curved leaf border
      {
        d: "M77 96 C84 79 98 69 116 69 C130 69 140 73 147 80",
        w: 1.15,
        o: 0.74,
        t: 310,
        dur: 220,
      },
      // Radial bamboo ribs
      { d: "M109 113 L32 82", w: 1.1, o: 0.65, t: 360, dur: 150 },
      { d: "M109 113 L42 62", w: 1.0, o: 0.58, t: 390, dur: 150 },
      { d: "M109 113 L56 44", w: 1.05, o: 0.62, t: 420, dur: 150 },
      { d: "M109 113 L73 30", w: 1.0, o: 0.55, t: 450, dur: 150 },
      { d: "M109 113 L94 23", w: 1.05, o: 0.64, t: 480, dur: 150 },
      { d: "M109 113 L116 20", w: 1.0, o: 0.62, t: 510, dur: 150 },
      { d: "M109 113 L138 23", w: 1.05, o: 0.64, t: 540, dur: 150 },
      { d: "M109 113 L156 32", w: 1.0, o: 0.6, t: 570, dur: 150 },
      { d: "M109 113 L169 40", w: 0.95, o: 0.54, t: 600, dur: 140 },
      // Rivet pivot base
      { d: "M104 114 C107 109 114 109 116 115 C114 120 107 120 104 114", w: 1.4, o: 0.85, t: 620, dur: 130 },
      { d: "M110 116 L136 115", w: 0.65, o: 0.36, t: 640, dur: 120 },
      // Delicate inner bamboo shading
      { d: "M106 108 L86 78 M108 108 L98 73 M110 108 L111 71 M112 108 L124 72 M114 108 L135 76", w: 0.9, o: 0.48, t: 650, dur: 190 },
      // Sakura branch painted across fan leaf
      { d: "M58 84 C68 74 79 65 92 55 C103 46 114 40 126 42", w: 1.35, o: 0.78, t: 700, dur: 240 },
      { d: "M64 71 C69 66 75 68 72 75 C67 79 60 76 64 71", w: 1.0, o: 0.68, t: 780, dur: 130 },
      { d: "M82 54 C87 49 92 51 90 57 C85 62 79 58 82 54", w: 1.05, o: 0.7, t: 810, dur: 130 },
      { d: "M100 39 C105 33 109 36 107 43 C103 48 97 44 100 39", w: 1.05, o: 0.72, t: 840, dur: 130 },
      { d: "M87 62 L94 68 M102 47 L107 55", w: 0.85, o: 0.56, t: 860, dur: 120 },
    ],
  },

  // 2. Нас ждут перемены — jar with brushes
  jar: {
    viewBox: "13 8 148 111",
    seed: 22,
    scale: 1.65,
    strokes: [
      // Table horizon & vertical construction guides
      { d: "M14 108 L158 106", w: 0.75, o: 0.44, t: 0, dur: 220 },
      { d: "M57 52 L56 111", w: 0.5, o: 0.25, t: 40, dur: 150 },
      { d: "M109 50 L107 111", w: 0.5, o: 0.25, t: 70, dur: 150 },
      // Jar body & rim
      { d: "M64 56 C61 52 72 48 84 48 C96 48 106 52 103 56 C100 61 68 61 64 56", w: 1.45, o: 0.88, t: 100, dur: 220 },
      { d: "M65 58 C61 62 56 66 56 76 C56 91 58 101 66 105 C76 109 94 109 102 104 C109 100 110 88 109 74 C109 65 104 61 101 58", w: 1.5, o: 0.86, t: 180, dur: 300 },
      // Water line & bottom ellipse
      { d: "M57 74 C72 78 96 77 109 73", w: 0.9, o: 0.56, t: 310, dur: 160 },
      { d: "M60 99 C73 103 94 103 106 98", w: 1.15, o: 0.68, t: 340, dur: 160 },
      { d: "M66 64 C63 75 64 90 68 101", w: 0.85, o: 0.45, t: 370, dur: 150 },
      // Brushes emerging from the jar
      { d: "M73 56 L51 22 C47 18 44 21 48 27 L55 31", w: 1.35, o: 0.86, t: 400, dur: 220 },
      { d: "M78 56 L66 32 C62 28 60 32 63 36 L69 39", w: 1.2, o: 0.78, t: 460, dur: 190 },
      { d: "M84 56 L88 18 L86 14 L82 20 L84 56", w: 1.35, o: 0.86, t: 520, dur: 220 },
      { d: "M90 56 L104 29 C108 22 112 25 108 32 L101 37", w: 1.3, o: 0.84, t: 580, dur: 210 },
      { d: "M95 56 L112 42 L125 38", w: 1.15, o: 0.78, t: 640, dur: 170 },
      // Shading hatching on jar right side & cast shadow
      { d: "M95 82 L105 90 M92 86 L103 96 M90 91 L100 100 M97 78 L107 85", w: 0.7, o: 0.42, t: 720, dur: 180 },
      { d: "M104 107 L132 106 M106 105 L125 104 M102 109 L139 107", w: 0.8, o: 0.4, t: 780, dur: 170 },
    ],
  },

  // 3. Под снос — old crumbling building contour in perspective
  building: {
    viewBox: "24 14 171 114",
    seed: 31,
    scale: 1.55,
    strokes: [
      // Vertical corner axis & ground construction lines
      { d: "M102 22 L103 116", w: 0.6, o: 0.32, t: 0, dur: 180 },
      { d: "M34 109 L190 104", w: 0.7, o: 0.36, t: 40, dur: 180 },
      // Smoke wisps / rising dust behind left wall
      { d: "M48 64 C46 50 40 44 37 32 C35 26 39 21 43 17", w: 0.95, o: 0.62, t: 80, dur: 200 },
      { d: "M53 60 C51 47 45 40 43 29", w: 0.8, o: 0.5, t: 120, dur: 170 },
      // Main building silhouette & crumbled parapet
      {
        d: "M44 106 L44 68 L54 66 L54 55 L74 47 L74 41 L106 29 L138 38 L138 50 L147 52 L147 44 L158 47 L158 60 L175 68 L179 106",
        w: 1.65,
        o: 0.88,
        t: 150,
        dur: 340,
      },
      // Cornice band & vertical corner
      { d: "M106 29 L106 101", w: 1.45, o: 0.84, t: 310, dur: 180 },
      { d: "M56 64 L106 49 L174 72", w: 1.3, o: 0.8, t: 360, dur: 230 },
      { d: "M56 68 L106 53 L174 76", w: 0.85, o: 0.5, t: 410, dur: 200 },
      // Windows & doorway
      { d: "M67 104 L67 74 L86 68 L86 102", w: 1.4, o: 0.85, t: 460, dur: 180 },
      { d: "M73 75 L73 102", w: 0.75, o: 0.45, t: 500, dur: 120 },
      { d: "M114 98 L114 68 L132 73 L132 100", w: 1.35, o: 0.84, t: 530, dur: 180 },
      { d: "M119 72 L119 98 M123 73 L123 99 M127 74 L127 99", w: 0.75, o: 0.48, t: 570, dur: 160 },
      { d: "M140 96 L140 76 L151 79 L151 97 Z", w: 1.25, o: 0.78, t: 620, dur: 160 },
      { d: "M159 101 L159 80 L170 84 L170 102", w: 1.25, o: 0.78, t: 660, dur: 160 },
      // Ground rubble contour & perspective strokes
      { d: "M38 108 C54 102 68 108 82 103 C96 98 112 96 126 102 C142 108 158 100 183 107", w: 1.4, o: 0.82, t: 700, dur: 240 },
      { d: "M58 53 L58 63 M66 50 L66 60 M74 47 L74 57 M84 43 L84 53 M93 39 L93 49", w: 0.7, o: 0.42, t: 780, dur: 160 },
    ],
  },

  // 4. В мастерской — angled artist clamp lamp
  lamp: {
    viewBox: "27 13 168 110",
    seed: 47,
    scale: 1.6,
    strokes: [
      // Subtle center & light cone construction lines
      { d: "M58 102 L152 38", w: 0.6, o: 0.3, t: 0, dur: 180 },
      { d: "M64 60 L48 48", w: 0.6, o: 0.3, t: 40, dur: 130 },
      { d: "M89 96 L104 114", w: 0.6, o: 0.3, t: 60, dur: 130 },
      // Support rod / arm
      { d: "M123 50 L185 18 L190 22 L182 30", w: 1.55, o: 0.88, t: 100, dur: 240 },
      { d: "M127 55 L186 24", w: 1.2, o: 0.74, t: 160, dur: 200 },
      // Joint pivot ring
      { d: "M115 47 C120 42 128 45 129 52 C129 59 122 63 116 60 C111 56 111 51 115 47", w: 1.45, o: 0.86, t: 230, dur: 160 },
      // Lamp shade curved profile
      {
        d: "M116 55 C107 43 96 36 86 42 C82 47 84 56 76 62 C68 67 56 64 49 69",
        w: 1.55,
        o: 0.88,
        t: 310,
        dur: 260,
      },
      {
        d: "M119 64 C112 72 104 75 96 81 C89 86 89 98 84 102",
        w: 1.5,
        o: 0.86,
        t: 410,
        dur: 220,
      },
      // Open rim ellipse
      {
        d: "M49 69 C45 77 52 91 63 99 C73 106 83 106 85 98 C88 89 80 76 70 69 C60 63 51 64 49 69",
        w: 1.65,
        o: 0.9,
        t: 520,
        dur: 260,
      },
      {
        d: "M52 72 C49 79 55 90 65 96 C74 102 82 101 84 95",
        w: 0.85,
        o: 0.45,
        t: 640,
        dur: 170,
      },
      // Bulb inside shade
      { d: "M61 81 C57 86 61 93 68 95 C72 95 74 91 72 87", w: 1.35, o: 0.85, t: 700, dur: 170 },
      // Soft light ray ticks
      { d: "M62 94 L42 107", w: 0.65, o: 0.34, t: 800, dur: 140 },
    ],
  },

  // 5. Самарканд — eastern ceramic pitcher/teapot
  pitcher: {
    viewBox: "29 13 142 104",
    seed: 55,
    scale: 1.6,
    strokes: [
      // Vertical symmetry axis & surface line
      { d: "M96 14 L96 117", w: 0.55, o: 0.32, t: 0, dur: 180 },
      { d: "M24 107 L166 107", w: 0.75, o: 0.46, t: 30, dur: 200 },
      // Top flared mouth
      { d: "M82 23 C87 18 104 18 109 23 C106 29 85 29 82 23", w: 1.5, o: 0.88, t: 90, dur: 190 },
      // Neck & collar
      { d: "M83 25 C89 32 90 42 86 50", w: 1.45, o: 0.86, t: 190, dur: 160 },
      { d: "M108 25 C102 32 101 42 105 50", w: 1.45, o: 0.86, t: 220, dur: 160 },
      { d: "M86 48 C92 51 99 51 105 48", w: 1.15, o: 0.72, t: 270, dur: 120 },
      // Rounded body
      {
        d: "M86 50 C74 62 63 72 64 84 C65 97 78 105 96 105 C114 105 127 97 128 84 C129 72 118 62 105 50",
        w: 1.55,
        o: 0.88,
        t: 310,
        dur: 300,
      },
      // Foot base
      { d: "M80 102 L78 108 L113 108 L110 102", w: 1.4, o: 0.84, t: 440, dur: 160 },
      // Curved handle (left)
      { d: "M87 38 C64 29 48 41 49 60 C50 75 61 81 66 80", w: 1.5, o: 0.86, t: 480, dur: 220 },
      { d: "M87 44 C69 37 57 46 57 60 C58 70 64 74 67 74", w: 1.15, o: 0.72, t: 540, dur: 190 },
      // Graceful S-curve spout (right)
      { d: "M118 63 C128 54 134 39 147 32 L157 32", w: 1.5, o: 0.88, t: 590, dur: 210 },
      { d: "M128 80 C138 74 142 56 146 44 C148 39 152 35 157 32", w: 1.45, o: 0.86, t: 650, dur: 210 },
      // Center medallion & belt line
      { d: "M90 66 C94 61 101 62 101 69 C100 76 92 77 90 71 Z", w: 1.2, o: 0.76, t: 720, dur: 160 },
      { d: "M65 82 C83 89 108 89 127 81", w: 1.0, o: 0.64, t: 760, dur: 150 },
      // Hatching on right curve & cast shadow
      { d: "M108 80 L118 70 M106 86 L121 73 M109 92 L124 78 M114 95 L125 84", w: 0.75, o: 0.48, t: 810, dur: 160 },
      { d: "M100 109 L161 108 M104 111 L150 111", w: 0.9, o: 0.44, t: 860, dur: 160 },
    ],
  },

  // 6. После дождя — angled vintage briefcase
  briefcase: {
    viewBox: "23 20 162 96",
    seed: 63,
    scale: 1.55,
    strokes: [
      // Horizon/curb guideline extending behind briefcase
      { d: "M24 58 L184 36", w: 0.7, o: 0.4, t: 0, dur: 210 },
      // Vertical left edge extension
      { d: "M47 49 L46 112", w: 0.8, o: 0.45, t: 50, dur: 160 },
      // Front body outline
      { d: "M48 48 L152 38 L166 90 L72 106 Z", w: 1.6, o: 0.88, t: 100, dur: 300 },
      // Side perspective depth panel
      { d: "M48 48 L47 96 L72 106", w: 1.5, o: 0.85, t: 260, dur: 190 },
      // Top flap fold
      { d: "M48 48 L63 54 L67 78 L154 64 L152 38", w: 1.35, o: 0.82, t: 350, dur: 240 },
      { d: "M63 54 C94 50 124 46 152 38", w: 0.9, o: 0.52, t: 440, dur: 170 },
      // Buckle clasp
      { d: "M99 67 L115 65 L117 81 L101 83 Z", w: 1.5, o: 0.88, t: 500, dur: 170 },
      // Handle arched on top
      { d: "M77 45 L79 31 C94 26 109 25 117 30 L121 41", w: 1.55, o: 0.88, t: 580, dur: 210 },
      { d: "M84 44 L86 35 C96 31 107 30 112 34 L114 42", w: 1.15, o: 0.72, t: 650, dur: 180 },
      // Light inner seam & bottom shadow line
      { d: "M74 102 L162 87", w: 0.75, o: 0.45, t: 720, dur: 170 },
      { d: "M49 52 L60 95", w: 0.75, o: 0.42, t: 760, dur: 150 },
    ],
  },

  // Digital direction editorial sketch — drawing stylus on subtle plane
  stylus: {
    viewBox: "12 15 162 101",
    seed: 71,
    scale: 1.45,
    strokes: [
      { d: "M18 96 L156 88", w: 0.65, o: 0.34, t: 0, dur: 180 },
      { d: "M46 92 L134 24", w: 1.55, o: 0.86, t: 80, dur: 260 },
      { d: "M54 94 L142 29", w: 1.35, o: 0.8, t: 160, dur: 240 },
      { d: "M46 92 L37 104 L54 94", w: 1.45, o: 0.88, t: 310, dur: 160 },
      { d: "M134 24 C140 20 147 24 142 29", w: 1.35, o: 0.82, t: 390, dur: 120 },
      { d: "M108 45 L116 51", w: 1.1, o: 0.68, t: 440, dur: 110 },
      { d: "M37 104 C62 108 92 98 118 102 C136 105 148 97 159 95", w: 1.0, o: 0.56, t: 500, dur: 260 },
    ],
  },

  // Editorial sketch for Order / About — small sketchbook frame
  frame: {
    viewBox: "0 0 160 120",
    seed: 88,
    scale: 1.4,
    strokes: [
      { d: "M24 22 L134 18 L138 96 L22 100 Z", w: 1.4, o: 0.84, t: 0, dur: 300 },
      { d: "M33 31 L126 28 L129 88 L31 91 Z", w: 1.05, o: 0.64, t: 180, dur: 260 },
      { d: "M12 104 L148 98", w: 0.65, o: 0.34, t: 340, dur: 180 },
      { d: "M16 14 L16 108", w: 0.55, o: 0.25, t: 400, dur: 160 },
    ],
  },
};

// Small corrections, hatching and cast shadows follow the construction and main outline.
// Separate M commands are pen lifts, so even a row of hatching is traced one line at a time.
const finishing: Record<SvgSketchId, string[]> = {
  fan: [
    "M19 102L31 79 43 61 56 46 72 32 94 25 115 19 137 23 154 30 169 41 182 49",
    "M47 104Q65 66 104 68Q128 65 140 82M23 98L48 98 76 107 111 111M111 111L145 76 180 47",
    "M53 67L68 71 80 61 92 57 98 49 114 42 130 42M72 72L78 74 84 82M87 57Q78 53 77 45M105 46L105 30",
    "M58 64q4 0 6 6q-8 -1 -6 -6M76 51q-3 -5 0 -10q4 6 0 10M100 45q-8 -3 -7 -10q7 4 7 10M109 45q7 -3 11 2q-7 1 -11 -2M84 59q-1 9 -8 10q3 -8 8 -10",
    "M24 99L111 111M29 84L101 109M34 81L60 91M42 65L86 98M52 47L79 78M58 45L95 96M76 32L90 64M94 24L99 51M113 21L111 68M136 24L124 65M139 24L133 48M155 35L140 57M172 40L147 67",
    "M69 89L107 112M79 84L110 114M86 78L108 109M95 71L110 116M104 71L108 113M114 71L110 109M124 68L110 115M132 72L111 112M140 76L110 114",
    "M97 100L108 116M97 104L108 116M101 99L112 113M102 109L116 103M103 114L116 106M97 109L122 103M110 109L128 88M91 117L110 113M73 133L120 108",
  ],
  jar: [
    "M61 58Q83 65 103 57L106 61Q89 68 62 61ZM58 69L63 65 63 60M104 64L110 69 108 95Q108 109 91 110",
    "M69 55L49 25M52 23L55 30 48 28M54 35L58 34M75 56L65 38M65 37L69 34M81 54L83 27 89 23M80 25L90 27 88 32 81 31M85 53L105 30M102 29L106 34M94 54L102 37M101 51L115 39 130 36",
    "M57 80Q73 84 110 76M65 68L62 73 63 84M72 67L71 78M68 89L68 96M62 97Q92 106 107 95",
    "M100 74L96 85M106 74L98 88M108 76L97 93M107 81L96 98M108 86L101 97M107 90L103 100M60 80L60 94M62 86L63 98M66 101L71 104",
    "M102 80L106 88M100 84L105 93M97 87L103 95M97 92L101 96M60 99L66 104 86 108 103 105",
    "M95 105L128 104M95 107L138 106M111 103L122 106 102 107 135 105M84 110L117 109 85 107 109 105M108 100L116 104M106 102L111 106",
  ],
  building: [
    "M39 74L106 54 179 76M42 67L106 48 177 70M106 30L183 55M103 36L102 109M44 72L43 100",
    "M49 102L51 72 57 70 57 96M60 84L60 71 64 69 64 93M73 96L73 79 84 75M89 92L89 62M96 93L96 54",
    "M117 95L117 72 131 76M131 77L127 99M144 94L144 80 151 81M162 99L163 84 171 86M155 101L155 78M112 99L112 66 135 72 135 97",
    "M120 76L129 86M119 80L128 90M119 84L128 94M120 89L128 97M120 92L126 98M143 83L149 89M143 87L149 93M74 81L79 88M74 86L79 93M74 92L79 99",
    "M53 102L60 100 70 103 83 99 90 100 104 96 120 99 141 103 150 101 179 105M44 113L66 107 73 109 99 105 118 108 139 109 159 114M49 123L59 118 80 116 117 114 156 115",
    "M48 78L51 98M52 75L54 95M66 70L65 96M71 70L71 93M88 66L87 95M93 63L91 96M98 61L97 90M112 37L131 42M36 45L40 54 43 57 51 68",
  ],
  lamp: [
    "M123 51L173 27 183 21 188 24 181 29 177 28 134 51M127 60L176 33 184 31M113 59Q116 67 124 63L130 57M116 51Q123 44 126 53Q123 61 118 56Z",
    "M108 43Q103 51 116 61L109 68Q89 54 91 42M89 45Q85 58 106 71M76 61Q76 73 95 82M59 66Q84 67 89 93",
    "M56 70Q46 79 68 98Q84 109 85 94M66 84L73 79M71 91L79 85M56 85Q62 72 76 89Q71 97 62 92",
    "M57 97L37 111M66 102L55 119M78 105L76 116M51 87L32 97M88 100L99 110",
    "M67 65L75 74M72 64L82 78M75 61L87 77M80 59L86 70M84 56L99 75M89 55L101 69M94 53L107 65M99 47L109 62M102 46L111 58M110 47L113 52",
    "M75 69L79 65M78 72L82 68M81 74L85 69M87 78L90 74M88 81L94 77M90 86L96 81M85 97L89 89M49 79L53 85M48 76L51 80",
  ],
  pitcher: [
    "M82 24Q95 18 110 25M83 26Q96 33 108 25M89 28L91 48M103 30L102 46M85 44Q96 48 103 44",
    "M68 77Q72 62 87 52M68 86Q95 96 126 85M80 105Q91 109 112 105M96 63Q104 71 96 73Q89 70 96 63ZM96 58C80 59 82 81 97 79C112 78 112 58 96 58Z",
    "M88 41Q50 27 52 60Q54 72 65 76M113 58L124 58 134 49 142 37 151 34M127 74Q141 58 142 47M148 34L156 37",
    "M112 69L118 65M111 75L120 68M108 81L122 69M108 85L124 72M106 91L125 75M105 96L126 79M107 98L125 83M111 99L125 88M115 99L122 93",
    "M114 66L126 80M112 70L126 84M111 73L124 87M109 78L122 93M108 81L119 95M106 86L115 97M78 101L104 104",
    "M67 111L114 109 152 111M91 110L141 108 126 106 107 108M102 111L145 109 126 108 118 105M112 104L133 108M105 106L120 110",
  ],
  briefcase: [
    "M48 50L51 92 68 101M51 50L62 56 69 101 71 107M63 57L146 42 153 43M68 81L101 76M116 74L157 67M70 105L164 88 158 65M51 98L158 83",
    "M81 43L82 33Q107 25 114 31L118 41M77 40L87 38M111 36L120 35M97 66L117 64 119 81 102 84M101 71L116 69M108 74q-4 1 0 5q4 -2 0 -5M67 55L71 75",
    "M51 55L58 95M51 61L55 94M53 54L61 97M56 55L64 99M59 56L67 101M62 63L69 96",
    "M51 82L60 64M51 90L61 70M54 93L62 76M57 96L64 81M60 97L65 89M64 100L67 93M48 48L45 113",
    "M86 93L93 83M94 93L100 84M101 92L108 83M110 89L116 81M118 90L124 78M127 88L133 79M136 84L140 76",
    "M27 113L186 90M51 102L71 108 165 94 158 90M69 110L100 104 73 108 95 106M133 99L170 92 160 91",
  ],
  stylus: [
    "M44 93L52 94M53 87L60 90M131 26L140 33M113 44L116 49 134 34M64 79L102 49",
    "M39 104L44 96 48 99M49 91L52 94M51 89L55 92M53 87L57 90M55 85L59 88M57 83L61 86",
    "M32 107Q77 113 128 94T159 100M43 105L64 107 57 110M52 101L79 103M60 99L75 102",
  ],
  frame: [
    "M26 26L130 22 135 94M122 30L125 85 34 89M23 98L31 92M126 28L135 18M23 21L34 30M130 89L139 98",
    "M36 85L64 52 73 65 80 58 122 83M96 37a8 8 0 1 0 1 0M72 77L89 75 117 81M51 75L75 82",
    "M125 94L134 83M123 97L135 85M128 96L135 89M26 95L31 88M26 90L31 82M26 84L31 79M42 102L110 99 131 98",
  ],
};

function pencilLines(sketch: SvgSketchId) {
  const outline = SKETCHES[sketch].strokes.flatMap(({ d, w = 1.2, o = .76, t, dur = 200 }) =>
    d.split(/(?=M)/).map((path, index) => ({
      d: path, w, o, t: Math.round(t * 1.1) + index * 24, dur,
    })),
  );
  const details = finishing[sketch].flatMap((line) => line.split(/(?=M)/));
  const start = Math.max(...outline.map(({ t }) => t));
  return outline.concat(details.map((d, i) => ({
    d, w: [0.72, 0.9, 0.58, 1.12, 0.86][i % 5],
    o: [0.48, 0.36, 0.62, 0.54][i % 4],
    t: start + Math.round((1530 - start) * i / details.length), dur: i < 7 ? 165 : 96,
  })));
}

type PencilSketchProps = {
  sketch: SketchId;
  className?: string;
  animate?: boolean;
};

export function PencilSketch({ sketch, className = "", animate = true }: PencilSketchProps) {
  const id = useId();
  const raster = isRasterSketch(sketch);
  const ref = useDrawing(animate && !raster, 320);

  if (raster) {
    const asset = RASTER_SKETCHES[sketch];
    return (
      // eslint-disable-next-line @next/next/no-img-element -- Transparent monochrome ink sketch inverted smoothly in dark theme
      <img
        src={asset.src}
        alt=""
        aria-hidden="true"
        width={asset.width}
        height={asset.height}
        draggable={false}
        className={`${styles.raster} pencil-raster ${animate ? styles.rasterAnimate : ""} ${className}`}
      />
    );
  }

  const def = SKETCHES[sketch];
  const lines = pencilLines(sketch);
  return (
    <svg ref={ref} aria-hidden="true" viewBox={def.viewBox} className={`${styles.sketch} ${className}`}
      fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <filter id={id} x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency=".23" numOctaves="2" seed={def.seed} result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale={def.scale * 1.55}
            xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>
        {animate && (
          <g data-ghost="" opacity="0">
            {lines.map(({ d, w, o }, i) => (
              <path key={i} d={d} strokeWidth={w} strokeOpacity={o} />
            ))}
          </g>
        )}
        <g data-ink="">
          <g id={`${id}-lines`}>
            {lines.map(({ d, w, o, t, dur }, i) => (
              <path key={i} d={d} strokeWidth={w} strokeOpacity={o} pathLength="1"
                strokeDasharray="1 2" data-start={t} data-duration={dur} />
            ))}
          </g>
          <use href={`#${id}-lines`} opacity=".36" transform="translate(-.86 1.1) skewX(.4)" />
          <use href={`#${id}-lines`} opacity=".22" transform="translate(1.4 -.35) skewY(-.3)" />
        </g>
      </g>
    </svg>
  );
}
