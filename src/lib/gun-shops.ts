import {
  buildSearchText,
  type DirectoryCard,
  type DirectoryState,
  type FilterGroup,
  DIRECTORY_STATES,
} from "./directory";
import { stateName } from "./states";

/**
 * Gun shop directory.
 *
 * Add real shops to the `gunShops` array. One object per shop.
 * Set `isExample` to false and use the shop's own name, street and phone.
 * Do not invent a business name, a phone number, or a street address.
 *
 * Copy this shape:
 *
 * {
 *   id: "suburb-shop-name",          // unique slug: lowercase, hyphens
 *   name: "Shop name",
 *   state: "VIC",                    // VIC | NSW | QLD | SA | WA | TAS | NT | ACT
 *   suburb: "Suburb",
 *   postcode: "3000",                // four-digit postcode
 *   region: "Gippsland",             // broader area; included in search
 *   address: "1 High Street",        // street address only, no suburb
 *   phone: "(03) 9123 4567",         // text shown on the card, or null
 *   website: "https://example.com",  // absolute http(s) URL, or null
 *   services: ["Firearms", "Ammunition"],
 *   hours: "Mon–Fri 9am–5pm, Sat 9am–12pm",
 *   notes: "Transfers by appointment.",
 *   isExample: false,
 * }
 *
 * `services` must use one or more of these labels, spelled exactly:
 *   Firearms
 *   Ammunition
 *   Optics
 *   Reloading
 *   Gunsmithing
 *   Transfers & Licensing
 *   Apparel & Gear
 *
 * Listings with `isExample: true` are placeholders. The page badges them
 * "Example listing" and shows a notice while any placeholder remains.
 * Placeholder entries must not carry a real business name, phone number,
 * website, or street address. Delete them once real shops are in the file.
 */

export const GUN_SHOP_SERVICES = [
  "Firearms",
  "Ammunition",
  "Optics",
  "Reloading",
  "Gunsmithing",
  "Transfers & Licensing",
  "Apparel & Gear",
] as const;

export type GunShopService = (typeof GUN_SHOP_SERVICES)[number];

export type GunShop = {
  id: string;
  name: string;
  state: DirectoryState;
  suburb: string;
  postcode: string;
  region: string;
  address: string;
  phone: string | null;
  website: string | null;
  services: readonly GunShopService[];
  hours: string;
  notes: string;
  isExample: boolean;
};

const exampleNote =
  "Placeholder only. Not a real dealer, address or phone number. Safe to delete when a real shop is added.";

export const gunShops: readonly GunShop[] = [
  {
    id: "example-metro-counter",
    name: "Example Metro Counter",
    state: "VIC",
    suburb: "Exampleton",
    postcode: "0000",
    region: "Example coast",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Firearms", "Ammunition", "Optics"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-tableland-bench",
    name: "Example Tableland Bench",
    state: "NSW",
    suburb: "Sample Creek",
    postcode: "0001",
    region: "Example highlands",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Gunsmithing", "Transfers & Licensing"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-coastal-press",
    name: "Example Coastal Press",
    state: "QLD",
    suburb: "Placeholder Bay",
    postcode: "0002",
    region: "Example coast",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Reloading", "Ammunition"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-plains-outfitter",
    name: "Example Plains Outfitter",
    state: "SA",
    suburb: "Specimen Flat",
    postcode: "0003",
    region: "Example plains",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Apparel & Gear", "Firearms"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-inland-smith",
    name: "Example Inland Smith",
    state: "WA",
    suburb: "Dummy Siding",
    postcode: "0004",
    region: "Example inland",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Gunsmithing", "Optics"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-ridge-counter",
    name: "Example Ridge Counter",
    state: "TAS",
    suburb: "Mock Ridge",
    postcode: "0005",
    region: "Example ranges",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Firearms", "Optics", "Apparel & Gear"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-scrub-store",
    name: "Example Scrub Store",
    state: "NT",
    suburb: "Stand-in Crossing",
    postcode: "0006",
    region: "Example scrub",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Ammunition", "Transfers & Licensing"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
  {
    id: "example-camp-counter",
    name: "Example Camp Counter",
    state: "ACT",
    suburb: "Trial Camp",
    postcode: "0007",
    region: "Example tableland",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    services: ["Reloading", "Apparel & Gear", "Firearms"],
    hours: "Not published — example listing",
    notes: exampleNote,
    isExample: true,
  },
];

export const gunShopFilterGroups: readonly FilterGroup[] = [
  { id: "state", label: "State or territory", options: DIRECTORY_STATES },
  { id: "services", label: "Services", options: GUN_SHOP_SERVICES },
];

function contact(value: string | null): string | null {
  const trimmed = value?.trim() ?? "";
  return trimmed.length > 0 ? trimmed : null;
}

export function toGunShopCard(shop: GunShop): DirectoryCard {
  const phone = contact(shop.phone);
  const website = contact(shop.website);
  return {
    id: shop.id,
    name: shop.name,
    state: shop.state,
    suburb: shop.suburb,
    postcode: shop.postcode,
    region: shop.region,
    address: shop.address,
    phone,
    website,
    tags: shop.services,
    tagLabel: "Services",
    facts: [{ label: "Hours", value: shop.hours }],
    notes: shop.notes,
    isExample: shop.isExample,
    searchText: buildSearchText([
      shop.name,
      shop.suburb,
      shop.postcode,
      shop.region,
      shop.address,
      shop.state,
      stateName(shop.state),
      shop.services,
      shop.hours,
      shop.notes,
    ]),
    facets: {
      state: shop.state,
      services: shop.services,
    },
  };
}

export const gunShopCards: readonly DirectoryCard[] = gunShops.map(toGunShopCard);
