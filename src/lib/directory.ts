/** State and territory codes, in the same order as the states guide. */
export const DIRECTORY_STATES = ["VIC", "NSW", "QLD", "SA", "WA", "TAS", "NT", "ACT"] as const;

export type DirectoryState = (typeof DIRECTORY_STATES)[number];

export type FilterGroup = {
  id: string;
  label: string;
  options: readonly string[];
};

export type DirectoryFact = {
  label: string;
  value: string;
};

/**
 * A listing prepared for the shared directory UI.
 * `facets` drives the filter chips. A string is a single-value facet
 * (state, access). An array is a multi-value facet (services, disciplines).
 * Within one facet, any selected chip matches. Facets combine together.
 */
export type DirectoryCard = {
  id: string;
  name: string;
  /** Optional page for this listing. The card title links to it. */
  href?: string;
  state: string;
  suburb: string;
  postcode: string;
  region: string;
  address: string;
  phone: string | null;
  website: string | null;
  tags: readonly string[];
  tagLabel: string;
  facts: readonly DirectoryFact[];
  notes: string;
  isExample: boolean;
  searchText: string;
  facets: Record<string, string | readonly string[]>;
};

export type DirectoryFilterState = {
  query: string;
  selected: Record<string, readonly string[]>;
};

/** Join the fields a keyword search should see. Nulls and blanks are dropped. */
export function buildSearchText(parts: ReadonlyArray<string | null | undefined | readonly string[]>): string {
  const words: string[] = [];
  for (const part of parts) {
    if (Array.isArray(part)) {
      words.push(...part);
      continue;
    }
    if (typeof part === "string" && part.trim()) words.push(part.trim());
  }
  return words.join(" ").replace(/\s+/g, " ").trim();
}

export function emptyFilters(groups: readonly FilterGroup[]): DirectoryFilterState {
  const selected: Record<string, readonly string[]> = {};
  for (const group of groups) selected[group.id] = [];
  return { query: "", selected };
}

/**
 * Live directory search.
 * Every word in the query must appear somewhere in `searchText`.
 * Each filter group is optional. Inside a group, a listing matches if it
 * has any selected value. A listing must match every group that has a selection.
 */
export function filterDirectory(
  cards: readonly DirectoryCard[],
  filters: DirectoryFilterState,
): DirectoryCard[] {
  const tokens = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);

  return cards.filter((card) => {
    if (tokens.length > 0) {
      const haystack = card.searchText.toLowerCase();
      if (!tokens.every((token) => haystack.includes(token))) return false;
    }

    for (const [group, chosen] of Object.entries(filters.selected)) {
      if (chosen.length === 0) continue;
      const value = card.facets[group];
      const values = typeof value === "string" ? [value] : value ? [...value] : [];
      if (!chosen.some((option) => values.includes(option))) return false;
    }

    return true;
  });
}

export function filtersAreActive(filters: DirectoryFilterState): boolean {
  if (filters.query.trim()) return true;
  return Object.values(filters.selected).some((chosen) => chosen.length > 0);
}

/** `tel:` href. Keeps a leading plus and the digits; drops spaces and brackets. */
export function phoneHref(phone: string): string {
  const compact = phone.trim().replace(/[^\d+]/g, "");
  const normalised = compact.startsWith("+")
    ? `+${compact.slice(1).replace(/\+/g, "")}`
    : compact.replace(/\+/g, "");
  return `tel:${normalised}`;
}

export function resultCountLabel(shown: number, total: number, singular: string, plural: string): string {
  if (total === 0) return `No ${plural} yet`;
  const noun = shown === 1 ? singular : plural;
  if (shown === total) return `${shown} ${noun}`;
  return `${shown} of ${total} ${plural}`;
}
