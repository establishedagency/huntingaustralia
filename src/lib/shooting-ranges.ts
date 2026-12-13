import {
  buildSearchText,
  type DirectoryCard,
  type DirectoryState,
  type FilterGroup,
  DIRECTORY_STATES,
} from "./directory";
import { stateName } from "./states";

/**
 * Shooting range directory.
 *
 * Add real ranges to the `shootingRanges` array. One object per range.
 * Set `isExample` to false and use the club's own name, street and phone.
 * Do not invent a range name, a phone number, or a street address.
 *
 * Copy this shape:
 *
 * {
 *   id: "suburb-range-name",         // unique slug: lowercase, hyphens
 *   name: "Range name",
 *   state: "VIC",                    // VIC | NSW | QLD | SA | WA | TAS | NT | ACT
 *   suburb: "Suburb",
 *   postcode: "3000",                // four-digit postcode
 *   region: "Gippsland",             // broader area; included in search
 *   address: "1 Range Road",         // street address only, no suburb
 *   maxDistance: "300m",             // e.g. "100m", "300m", "500m+"
 *   disciplines: ["Centrefire Rifle", "Rimfire"],
 *   access: "Members & Guests",      // see the access list below
 *   phone: "(03) 9123 4567",         // text shown on the card, or null
 *   website: "https://example.com",  // absolute http(s) URL, or null
 *   notes: "Sighting-in on Sunday mornings. Book ahead.",
 *   isExample: false,
 * }
 *
 * `disciplines` must use one or more of these labels, spelled exactly:
 *   Centrefire Rifle
 *   Rimfire
 *   Shotgun / Clay Target
 *   Pistol
 *   Long Range
 *   Sight-In / Zeroing
 *
 * `access` must be exactly one of:
 *   Public / Visitors Welcome
 *   Members & Guests
 *   Club Members Only
 *
 * Listings with `isExample: true` are placeholders. The page badges them
 * "Example listing" and shows a notice while any placeholder remains.
 * Placeholder entries must not carry a real range name, phone number,
 * website, or street address. Delete them once real ranges are in the file.
 */

export const RANGE_DISCIPLINES = [
  "Centrefire Rifle",
  "Rimfire",
  "Shotgun / Clay Target",
  "Pistol",
  "Long Range",
  "Sight-In / Zeroing",
] as const;

export const RANGE_ACCESS = [
  "Public / Visitors Welcome",
  "Members & Guests",
  "Club Members Only",
] as const;

export type RangeDiscipline = (typeof RANGE_DISCIPLINES)[number];
export type RangeAccess = (typeof RANGE_ACCESS)[number];

export type ShootingRange = {
  id: string;
  name: string;
  state: DirectoryState;
  suburb: string;
  postcode: string;
  region: string;
  address: string;
  maxDistance: string;
  disciplines: readonly RangeDiscipline[];
  access: RangeAccess;
  phone: string | null;
  website: string | null;
  notes: string;
  isExample: boolean;
};

const exampleNote =
  "Placeholder only. Not a real range, address or phone number. Do not travel on the strength of this card.";

export const shootingRanges: readonly ShootingRange[] = [
  {
    id: "example-metro-mound",
    name: "Example Metro Mound",
    state: "VIC",
    suburb: "Exampleton",
    postcode: "0000",
    region: "Example coast",
    address: "Example Street (not a real address)",
    maxDistance: "100m",
    disciplines: ["Centrefire Rifle", "Rimfire", "Sight-In / Zeroing"],
    access: "Public / Visitors Welcome",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-highlands-butts",
    name: "Example Highlands Butts",
    state: "NSW",
    suburb: "Sample Creek",
    postcode: "0001",
    region: "Example highlands",
    address: "Example Street (not a real address)",
    maxDistance: "300m",
    disciplines: ["Centrefire Rifle", "Long Range"],
    access: "Members & Guests",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-clay-paddock",
    name: "Example Clay Paddock",
    state: "QLD",
    suburb: "Placeholder Bay",
    postcode: "0002",
    region: "Example coast",
    address: "Example Street (not a real address)",
    maxDistance: "100m",
    disciplines: ["Shotgun / Clay Target"],
    access: "Public / Visitors Welcome",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-pistol-gallery",
    name: "Example Pistol Gallery",
    state: "SA",
    suburb: "Specimen Flat",
    postcode: "0003",
    region: "Example plains",
    address: "Example Street (not a real address)",
    maxDistance: "50m",
    disciplines: ["Pistol"],
    access: "Club Members Only",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-inland-line",
    name: "Example Inland Line",
    state: "WA",
    suburb: "Dummy Siding",
    postcode: "0004",
    region: "Example inland",
    address: "Example Street (not a real address)",
    maxDistance: "500m+",
    disciplines: ["Long Range", "Centrefire Rifle"],
    access: "Members & Guests",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-valley-zero",
    name: "Example Valley Zero",
    state: "TAS",
    suburb: "Mock Ridge",
    postcode: "0005",
    region: "Example ranges",
    address: "Example Street (not a real address)",
    maxDistance: "100m",
    disciplines: ["Sight-In / Zeroing", "Rimfire"],
    access: "Public / Visitors Welcome",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-escarpment-mound",
    name: "Example Escarpment Mound",
    state: "NT",
    suburb: "Stand-in Crossing",
    postcode: "0006",
    region: "Example scrub",
    address: "Example Street (not a real address)",
    maxDistance: "300m",
    disciplines: ["Centrefire Rifle", "Shotgun / Clay Target"],
    access: "Club Members Only",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-grassland-club",
    name: "Example Grassland Club",
    state: "ACT",
    suburb: "Trial Camp",
    postcode: "0007",
    region: "Example tableland",
    address: "Example Street (not a real address)",
    maxDistance: "100m",
    disciplines: ["Pistol", "Rimfire"],
    access: "Club Members Only",
    phone: null,
    website: null,
    notes: exampleNote,
    isExample: true,
  },
];

export const shootingRangeFilterGroups: readonly FilterGroup[] = [
  { id: "state", label: "State or territory", options: DIRECTORY_STATES },
  { id: "disciplines", label: "Disciplines", options: RANGE_DISCIPLINES },
  { id: "access", label: "Access", options: RANGE_ACCESS },
];

function contact(value: string | null): string | null {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : null;
}

export function toShootingRangeCard(range: ShootingRange): DirectoryCard {
  const phone = contact(range.phone);
  const website = contact(range.website);
  return {
    id: range.id,
    name: range.name,
    state: range.state,
    suburb: range.suburb,
    postcode: range.postcode,
    region: range.region,
    address: range.address,
    phone,
    website,
    tags: range.disciplines,
    tagLabel: "Disciplines",
    facts: [
      { label: "Distance", value: range.maxDistance },
      { label: "Access", value: range.access },
    ],
    notes: range.notes,
    isExample: range.isExample,
    searchText: buildSearchText([
      range.name,
      range.suburb,
      range.postcode,
      range.region,
      range.address,
      range.state,
      stateName(range.state),
      range.disciplines,
      range.access,
      range.maxDistance,
      range.notes,
    ]),
    facets: {
      state: range.state,
      disciplines: range.disciplines,
      access: range.access,
    },
  };
}

export const shootingRangeCards: readonly DirectoryCard[] = shootingRanges.map(toShootingRangeCard);
