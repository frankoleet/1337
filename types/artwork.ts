export const digitalCategories = [
  "Портреты",
  "Персонажи",
  "Иллюстрации",
  "Скетчи",
] as const;

export const categories = digitalCategories;
export type DigitalCategory = (typeof digitalCategories)[number];
export type Category = DigitalCategory;
export type ArtworkCategory = DigitalCategory | "Живопись" | "Архив";
export type ArtworkType = "painting" | "digital";
export type ArtworkStatus = "В наличии" | "Забронировано" | "Продано";

export type SketchId =
  | "fan"
  | "jar"
  | "building"
  | "lamp"
  | "pitcher"
  | "briefcase"
  | "stylus"
  | "frame"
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

export type GalleryFrame = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
};

/** Backwards-compatible alias used by legacy components */
export type Frame = GalleryFrame;

export type Artwork = {
  id: string;
  slug: string;
  title: string;
  /** Render single-line title in italic (e.g. "Самарканд") */
  singleItalic?: boolean;
  /** Optional custom two-line split for editorial hero titles: [regularLine, italicLine] */
  titleLines?: [string, string];
  category: ArtworkCategory;
  type: ArtworkType;
  description?: string;
  /** Primary image (full painting or cover illustration) */
  image: string;
  /** All gallery frames including primary image and detail crops or series frames */
  gallery: [GalleryFrame, ...GalleryFrame[]];
  /** Convenience alias kept in sync with gallery for compatibility */
  frames: [GalleryFrame, ...GalleryFrame[]];
  technique: string;
  /** Physical width in cm (paintings) or px (digital, optional) */
  width?: number;
  /** Physical height in cm (paintings) or px (digital, optional) */
  height?: number;
  year?: number;
  price?: number;
  currency?: "RUB";
  status?: ArtworkStatus;
  /** Dominant pigment hex extracted from the painting or illustration */
  paletteColor: string;
  /** Backwards-compatible alias for paletteColor */
  tone?: string;
  /** Transparent impasto oil paint swatch asset path (paintings) */
  paintSwatch?: string;
  /** Associated animated graphite SVG sketch */
  sketch?: SketchId;
  /** Optional original Telegram post URL */
  telegramPostUrl?: string;
  featured: boolean;
  sortOrder: number;
};
