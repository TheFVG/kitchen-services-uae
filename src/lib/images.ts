import type { PageEntry } from "@/lib/kitchen";

export type SiteImage = {
  src: string;
  alt: string;
  priority?: boolean;
};

export const LOCAL_IMAGES = {
  hero: {
    src: "/images/hero-background.jpg",
    alt: "Modern commercial kitchen in the UAE — professional grease management services",
    priority: true,
  },
  beforeAfter: {
    src: "/images/grease-trap-before-after.jpg",
    alt: "Before and after comparison of a commercial kitchen grease trap cleaning in the UAE",
    priority: true,
  },
  pumping: {
    src: "/images/grease-trap-pumping.jpg",
    alt: "Technician servicing a commercial kitchen grease trap in the UAE",
    priority: true,
  },
} satisfies Record<string, SiteImage>;

export const HERO_BACKGROUND = {
  src: "/images/hero-background.jpg",
  alt: "Commercial kitchen grease management service in the UAE",
};

/** Primary hero photo — same on home and all service pages. */
export const DEFAULT_HERO_IMAGE = LOCAL_IMAGES.pumping;

function hashSlug(slug: string): number {
  let hash = 0;
  for (let i = 0; i < slug.length; i += 1) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function getHeroImage(_page: PageEntry): SiteImage {
  return { ...DEFAULT_HERO_IMAGE, priority: true };
}

export function getSecondaryImage(page: PageEntry): SiteImage {
  const options = [LOCAL_IMAGES.beforeAfter, HERO_BACKGROUND, LOCAL_IMAGES.pumping];
  return options[hashSlug(page.slug) % options.length]!;
}
