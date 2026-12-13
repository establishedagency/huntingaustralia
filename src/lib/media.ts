export type Photo = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

function photo(base: string, width: number, height: number, smallWidth: number): Photo {
  return {
    src: `/images/${base}.webp`,
    srcSet: `/images/${base}-sm.webp ${smallWidth}w, /images/${base}.webp ${width}w`,
    width,
    height,
  };
}

export function heroPhoto(index: 1 | 2 | 3): Photo {
  return photo(`heroes/hero-home-${index}`, 1920, 1080, 960);
}

export function tilePhoto(name: "licensing" | "animals" | "armory" | "areas"): Photo {
  return photo(`tiles/tile-${name}`, 1200, 900, 720);
}

export function landPhoto(slug: string): Photo {
  return photo(`land/land-${slug}`, 1200, 800, 720);
}

export function statePhoto(code: string): Photo {
  return photo(`states/state-${code}`, 1600, 900, 800);
}

export function animalHeroPhoto(slug: string): Photo {
  return photo(`animals/animal-${slug}`, 1600, 667, 800);
}

export function animalHabitatPhoto(slug: string, index: 1 | 2): Photo {
  return photo(`animals/animal-${slug}-habitat-${index}`, 1200, 800, 800);
}

export function areaPhoto(land: string, variant: 1 | 2 | 3 | 4): Photo {
  return photo(`areas/area-${land}-${variant}`, 1600, 667, 800);
}

export function blogPhoto(slug: string): Photo {
  return photo(`blog/blog-${slug}`, 1600, 900, 800);
}

export function cartridgeSrc(slug: string): string {
  return `/images/armory/cartridge-${slug}.svg`;
}

/** Deterministic 1–4 pick from a slug. Stable if the area list is reordered. */
export function variantForSlug(slug: string): 1 | 2 | 3 | 4 {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (Math.imul(hash, 33) + slug.charCodeAt(i)) >>> 0;
  }
  return ((hash % 4) + 1) as 1 | 2 | 3 | 4;
}

export const OG_IMAGE = {
  url: "/images/og/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Hunting Australia share image: sage contour lines and a rust point on charcoal, with a clear panel on the left.",
};

export const BRAND = {
  logoLight: "/images/brand/logo-light.svg",
  logoDark: "/images/brand/logo-dark.svg",
  mark: "/images/brand/mark.svg",
  badge: "/images/brand/club-badge-1.svg",
  pattern: "/images/brand/pattern-contours-1.svg",
  patternFooter: "/images/brand/pattern-contours-footer.svg",
};
