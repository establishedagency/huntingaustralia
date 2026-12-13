import {
  buildSearchText,
  type DirectoryCard,
  type DirectoryState,
  type FilterGroup,
  DIRECTORY_STATES,
} from "./directory";
import { gunShopRecords } from "./gun-shop-data";
import { stateName } from "./states";

/**
 * Gun shop directory.
 *
 * The shop list lives in `gun-shop-data.ts`, generated from the research file
 * by `data/source/gun-shops/publish.mjs` in the static-site repo. Edit the
 * research or the script, then run it again, rather than editing that file.
 *
 * Every shop carries the sources its details came from and the date it was
 * checked. Do not invent a business name, a phone number, or a street address.
 * Leave a field empty when no source gives it.
 *
 * `services` must use one or more of these labels, spelled exactly:
 *   Firearms
 *   Ammunition
 *   Optics
 *   Reloading
 *   Gunsmithing
 *   Transfers & Licensing
 *   Apparel & Gear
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

export type GunShopBranch = {
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  phone: string | null;
};

export type GunShopSource = { label: string; url: string };

export type GunShopRecord = {
  /** Unique slug, also the page address: /gun-shops/<id> */
  id: string;
  name: string;
  /** Plain description such as "Gun shop", "Gunsmith" or "Hunting and fishing store". */
  kind: string;
  state: DirectoryState;
  suburb: string;
  postcode: string;
  /** Street address only, no suburb. Empty when no source gives one. */
  address: string;
  phone: string | null;
  website: string | null;
  services: readonly GunShopService[];
  /** Other things the shop sells or does, in a short phrase. */
  otherServices: string;
  /** Empty when no source gives opening hours. */
  hours: string;
  /** One or two sentences, written from the sources. */
  summary: string;
  branches: readonly GunShopBranch[];
  sources: readonly GunShopSource[];
  /** ISO date the details were last checked. */
  lastChecked: string;
};

export type GunShop = GunShopRecord;

export const gunShops: readonly GunShop[] = gunShopRecords;

export function getGunShop(id: string): GunShop | undefined {
  return gunShops.find((shop) => shop.id === id);
}

export function gunShopsInState(state: string): GunShop[] {
  const code = state.toUpperCase();
  return gunShops
    .filter((shop) => shop.state === code)
    .slice()
    .sort((a, b) => a.suburb.localeCompare(b.suburb) || a.name.localeCompare(b.name));
}

export function gunShopHref(shop: Pick<GunShop, "id">): string {
  return `/gun-shops/${shop.id}`;
}

/** "77 Victoria Street, Dubbo NSW 2830", skipping any part that is missing. */
export function fullAddress(place: { address: string; suburb: string; state: string; postcode: string }): string {
  const locality = [place.suburb, place.state, place.postcode].filter(Boolean).join(" ");
  return [place.address, locality].filter(Boolean).join(", ");
}

/** "14 December 2026" from "2026-12-14". */
export function checkedDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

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
    href: gunShopHref(shop),
    state: shop.state,
    suburb: shop.suburb,
    postcode: shop.postcode,
    region: shop.kind,
    address: shop.address,
    phone,
    website,
    tags: shop.services,
    tagLabel: "Services",
    facts: shop.hours ? [{ label: "Hours", value: shop.hours }] : [],
    notes: shop.summary,
    isExample: false,
    searchText: buildSearchText([
      shop.name,
      shop.kind,
      shop.suburb,
      shop.postcode,
      shop.address,
      shop.state,
      stateName(shop.state),
      shop.services,
      shop.otherServices,
      shop.branches.map((branch) => branch.suburb),
      shop.summary,
    ]),
    facets: {
      state: shop.state,
      services: shop.services,
    },
  };
}

export const gunShopCards: readonly DirectoryCard[] = gunShops.map(toGunShopCard);
