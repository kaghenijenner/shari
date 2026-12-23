import media from "./media.json";

export type PhotoCategory = "big-days" | "squad" | "candid";
export type PhotoFilter = "all" | PhotoCategory;

export type MediaSource = {
  width: number;
  height: number;
  url: string;
};

export type Photo = {
  slug: string;
  category: PhotoCategory;
  caption: string;
  alt: string;
  width: number;
  height: number;
  lqip: string;
  sources: MediaSource[];
};

export type Video = {
  slug: string;
  title: string;
  subtitle: string;
  duration: number;
  durationLabel: string;
  width: number;
  height: number;
  lqip: string;
  posterSources: MediaSource[];
  src: string;
};

export const photos = media.photos as Photo[];
export const videos = media.videos as Video[];
export const heroSlugs = media.hero as {
  main: string;
  secondary: string;
  tertiary: string;
};

export const categoryMeta: Record<
  PhotoFilter,
  { label: string; short: string }
> = {
  all: { label: "All Moments", short: "All" },
  "big-days": { label: "Big Days", short: "Big Days" },
  squad: { label: "Squad Goals", short: "Squad" },
  candid: { label: "Candid Magic", short: "Candid" },
};

export const photoFilters: PhotoFilter[] = ["all", "big-days", "squad", "candid"];

export function getPhoto(slug: string): Photo {
  const photo = photos.find((item) => item.slug === slug);
  if (!photo) {
    throw new Error(`Unknown photo slug: ${slug}`);
  }
  return photo;
}

export function buildSrcSet(sources: MediaSource[]): string {
  return sources.map((source) => `${source.url} ${source.width}w`).join(", ");
}

export function buildLqip(photo: { lqip: string }): string {
  return `url("${photo.lqip}")`;
}
