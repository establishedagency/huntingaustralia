import assert from "node:assert/strict";
import test from "node:test";
import {
  DIRECTORY_STATES,
  buildSearchText,
  emptyFilters,
  filterDirectory,
  filtersAreActive,
  phoneHref,
  resultCountLabel,
  type DirectoryCard,
  type DirectoryFilterState,
} from "../src/lib/directory";
import { GUN_SHOP_SERVICES, gunShopCards, gunShops, toGunShopCard } from "../src/lib/gun-shops";
import { states } from "../src/lib/states";
import {
  RANGE_ACCESS,
  RANGE_DISCIPLINES,
  shootingRangeCards,
  shootingRanges,
  toShootingRangeCard,
} from "../src/lib/shooting-ranges";

function card(partial: Partial<DirectoryCard> & Pick<DirectoryCard, "id" | "name">): DirectoryCard {
  return {
    state: "VIC",
    suburb: "Exampleton",
    postcode: "0000",
    region: "Example coast",
    address: "Example Street (not a real address)",
    phone: null,
    website: null,
    tags: [],
    tagLabel: "Services",
    facts: [],
    notes: "",
    isExample: true,
    searchText: partial.searchText ?? partial.name,
    facets: partial.facets ?? { state: partial.state ?? "VIC" },
    ...partial,
  };
}

function filters(query: string, selected: DirectoryFilterState["selected"] = {}): DirectoryFilterState {
  return { query, selected };
}

test("keyword search matches name, place, postcode, region, address, tags and notes", () => {
  const listings = [
    card({
      id: "a",
      name: "Example Metro Counter",
      searchText: buildSearchText([
        "Example Metro Counter",
        "Exampleton",
        "0000",
        "Example coast",
        "Example Street",
        ["Optics"],
        "placeholder bench note",
      ]),
      tags: ["Optics"],
      facets: { state: "VIC", services: ["Optics"] },
    }),
    card({
      id: "b",
      name: "Example Scrub Store",
      state: "NT",
      suburb: "Stand-in Crossing",
      postcode: "0006",
      searchText: "Example Scrub Store Stand-in Crossing 0006",
      facets: { state: "NT", services: ["Ammunition"] },
    }),
  ];

  assert.deepEqual(filterDirectory(listings, filters("metro")).map((item) => item.id), ["a"]);
  assert.deepEqual(filterDirectory(listings, filters("EXAMPLETON")).map((item) => item.id), ["a"]);
  assert.deepEqual(filterDirectory(listings, filters("0006")).map((item) => item.id), ["b"]);
  assert.deepEqual(filterDirectory(listings, filters("coast")).map((item) => item.id), ["a"]);
  assert.deepEqual(filterDirectory(listings, filters("example street")).map((item) => item.id), ["a"]);
  assert.deepEqual(filterDirectory(listings, filters("optics")).map((item) => item.id), ["a"]);
  assert.deepEqual(filterDirectory(listings, filters("bench note")).map((item) => item.id), ["a"]);
});

test("search words all have to match, and blank queries do not filter", () => {
  const listings = [card({ id: "a", name: "Example Metro Counter", searchText: "Example Metro Counter" })];
  assert.equal(filterDirectory(listings, filters("   ")).length, 1);
  assert.equal(filterDirectory(listings, filters("metro missing")).length, 0);
  assert.equal(filterDirectory([], filters("")).length, 0);
});

test("state, service and access filters combine", () => {
  const listings = [
    card({
      id: "vic-optics",
      name: "Example Metro Counter",
      searchText: "Example Metro Counter",
      facets: { state: "VIC", services: ["Firearms", "Optics"] },
    }),
    card({
      id: "nsw-smith",
      name: "Example Tableland Bench",
      state: "NSW",
      searchText: "Example Tableland Bench",
      facets: { state: "NSW", services: ["Gunsmithing"], access: "Members & Guests" },
    }),
    card({
      id: "wa-line",
      name: "Example Inland Line",
      state: "WA",
      searchText: "Example Inland Line",
      facets: { state: "WA", services: ["Gunsmithing"], access: "Club Members Only" },
    }),
  ];

  assert.deepEqual(
    filterDirectory(listings, filters("", { state: ["VIC", "WA"] })).map((item) => item.id),
    ["vic-optics", "wa-line"],
  );
  assert.deepEqual(
    filterDirectory(listings, filters("", { services: ["Optics", "Gunsmithing"] })).map((item) => item.id),
    ["vic-optics", "nsw-smith", "wa-line"],
  );
  assert.deepEqual(
    filterDirectory(listings, filters("", { state: ["NSW"], services: ["Gunsmithing"] })).map((item) => item.id),
    ["nsw-smith"],
  );
  assert.deepEqual(
    filterDirectory(listings, filters("inland", { state: ["WA"], access: ["Club Members Only"] })).map((item) => item.id),
    ["wa-line"],
  );
  assert.equal(filterDirectory(listings, filters("", { state: ["SA"] })).length, 0);
});

test("filter activity, phone links and result counts", () => {
  const idle = emptyFilters([{ id: "state", label: "State", options: ["VIC"] }]);
  assert.equal(filtersAreActive(idle), false);
  assert.equal(filtersAreActive({ ...idle, query: "  " }), false);
  assert.equal(filtersAreActive({ ...idle, query: "vic" }), true);
  assert.equal(filtersAreActive({ query: "", selected: { state: ["VIC"] } }), true);

  assert.equal(phoneHref("(03) 9123 4567"), "tel:0391234567");
  assert.equal(phoneHref("+61 3 9123 4567"), "tel:+61391234567");
  assert.equal(resultCountLabel(0, 0, "shop", "shops"), "No shops yet");
  assert.equal(resultCountLabel(8, 8, "shop", "shops"), "8 shops");
  assert.equal(resultCountLabel(1, 8, "shop", "shops"), "1 of 8 shops");
  assert.equal(resultCountLabel(0, 8, "range", "ranges"), "0 of 8 ranges");
});

test("gun shop data is sourced, unique and searchable", () => {
  assert.equal(gunShops.length, gunShopCards.length);
  assert.ok(gunShops.length >= 100);
  const ids = new Set<string>();
  for (const shop of gunShops) {
    assert.equal(ids.has(shop.id), false, `duplicate id ${shop.id}`);
    ids.add(shop.id);
    assert.match(shop.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    assert.ok(DIRECTORY_STATES.includes(shop.state));
    assert.ok(shop.name.trim().length > 0);
    assert.ok(shop.suburb.trim().length > 0, `${shop.id} has no suburb`);
    assert.ok(shop.summary.trim().length > 0, `${shop.id} has no summary`);
    assert.ok(shop.sources.length > 0, `${shop.id} has no sources`);
    for (const source of shop.sources) assert.match(source.url, /^https?:\/\//);
    assert.match(shop.lastChecked, /^\d{4}-\d{2}-\d{2}$/);
    if (shop.website) assert.match(shop.website, /^https?:\/\//);
    if (shop.postcode) assert.match(shop.postcode, /^\d{4}$/);
    for (const service of shop.services) assert.ok(GUN_SHOP_SERVICES.includes(service));
    const prepared = toGunShopCard(shop);
    assert.equal(prepared.isExample, false);
    assert.equal(prepared.href, `/gun-shops/${shop.id}`);
    assert.equal(prepared.searchText.includes(shop.name), true);
    assert.equal(prepared.searchText.includes(shop.suburb), true);
    assert.equal(prepared.searchText.includes(shop.postcode), true);
    assert.equal(prepared.searchText.includes(shop.address), true);
    for (const service of shop.services) assert.equal(prepared.searchText.includes(service), true);
  }

  assert.deepEqual(
    DIRECTORY_STATES,
    states.map((state) => state.short),
  );
  const dubbo = filterDirectory(gunShopCards, filters("dubbo", { state: ["NSW"] }));
  assert.ok(dubbo.length > 0);
  assert.ok(dubbo.every((item) => item.state === "NSW"));
});

test("shooting range starter data is a labelled placeholder set", () => {
  assert.equal(shootingRanges.length, shootingRangeCards.length);
  assert.ok(shootingRanges.length >= 3);
  const ids = new Set<string>();
  for (const range of shootingRanges) {
    assert.equal(ids.has(range.id), false);
    ids.add(range.id);
    assert.ok(DIRECTORY_STATES.includes(range.state));
    assert.ok(RANGE_ACCESS.includes(range.access));
    assert.ok(range.disciplines.length > 0);
    assert.match(range.maxDistance, /\d+\s?m\+?$/);
    for (const discipline of range.disciplines) assert.ok(RANGE_DISCIPLINES.includes(discipline));
    const prepared = toShootingRangeCard(range);
    assert.equal(prepared.searchText.includes(range.name), true);
    assert.equal(prepared.searchText.includes(range.suburb), true);
    assert.equal(prepared.searchText.includes(range.postcode), true);
    assert.equal(prepared.searchText.includes(range.region), true);
    assert.equal(prepared.searchText.includes(range.notes), true);
    assert.equal(prepared.searchText.includes(range.maxDistance), true);
    for (const discipline of range.disciplines) assert.equal(prepared.searchText.includes(discipline), true);
    if (!range.isExample) continue;
    assert.match(range.name, /^Example /);
    assert.match(range.address, /Example Street/);
    assert.match(range.notes, /Not a real/);
    assert.equal(range.phone, null);
    assert.equal(range.website, null);
  }

  if (shootingRanges.every((range) => range.isExample)) {
    for (const state of DIRECTORY_STATES) assert.ok(shootingRanges.some((range) => range.state === state));
    for (const discipline of RANGE_DISCIPLINES) {
      assert.ok(shootingRanges.some((range) => range.disciplines.includes(discipline)));
    }
    for (const access of RANGE_ACCESS) assert.ok(shootingRanges.some((range) => range.access === access));
  }

  const longRange = filterDirectory(shootingRangeCards, filters("500m", { access: ["Members & Guests"] }));
  assert.deepEqual(longRange.map((item) => item.id), ["example-inland-line"]);
});
