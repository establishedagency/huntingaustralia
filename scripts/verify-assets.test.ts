import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { animals } from "../src/lib/animals";
import { areaVariant, areas, areasForLand } from "../src/lib/areas";
import { cartridges } from "../src/lib/cartridges";
import { lands } from "../src/lib/lands";
import {
  BRAND,
  OG_IMAGE,
  animalHabitatPhoto,
  animalHeroPhoto,
  areaPhoto,
  blogPhoto,
  cartridgeSrc,
  heroPhoto,
  landPhoto,
  statePhoto,
  tilePhoto,
  variantForSlug,
} from "../src/lib/media";
import { posts } from "../src/lib/posts";
import { states } from "../src/lib/states";

const publicRoot = path.join(import.meta.dirname, "..", "public");

function assertFile(urlPath: string) {
  const file = path.join(publicRoot, urlPath.replace(/^\//, ""));
  assert.ok(fs.existsSync(file), `missing ${urlPath}`);
}

function assertPhoto(photo: { src: string; srcSet: string }) {
  assertFile(photo.src);
  const small = photo.srcSet.split(",")[0]?.trim().split(" ")[0];
  assert.ok(small, "srcSet missing");
  assertFile(small);
}

test("brand, pattern, badge, favicon and Open Graph image exist", () => {
  for (const file of Object.values(BRAND)) assertFile(file);
  assertFile(OG_IMAGE.url);
  assert.ok(fs.existsSync(path.join(import.meta.dirname, "..", "src/app/icon.svg")));
  const mark = fs.readFileSync(path.join(publicRoot, "images/brand/mark.svg"), "utf8");
  const icon = fs.readFileSync(path.join(import.meta.dirname, "..", "src/app/icon.svg"), "utf8");
  assert.equal(mark, icon);
  assert.match(fs.readFileSync(path.join(publicRoot, "images/brand/logo-light.svg"), "utf8"), /#1C1B18/);
  assert.match(fs.readFileSync(path.join(publicRoot, "images/brand/logo-dark.svg"), "utf8"), /#EDE4D2/);
  assert.doesNotMatch(fs.readFileSync(path.join(publicRoot, "images/brand/logo-light.svg"), "utf8"), /#EDE4D2/);
});

test("homepage heroes, tiles and journal headers resolve", () => {
  for (const index of [1, 2, 3] as const) assertPhoto(heroPhoto(index));
  for (const name of ["licensing", "animals", "armory", "areas"] as const) assertPhoto(tilePhoto(name));
  assert.equal(posts.length, 5);
  for (const post of posts) assertPhoto(blogPhoto(post.slug));
});

test("states, lands, animals and habitats resolve", () => {
  assert.equal(states.length, 8);
  assert.equal(lands.length, 5);
  assert.equal(animals.length, 16);
  for (const state of states) assertPhoto(statePhoto(state.code));
  for (const land of lands) assertPhoto(landPhoto(land.slug));
  for (const animal of animals) {
    assertPhoto(animalHeroPhoto(animal.slug));
    assertPhoto(animalHabitatPhoto(animal.slug, 1));
    assertPhoto(animalHabitatPhoto(animal.slug, 2));
    assert.equal(animal.habitatAlt.length, 2);
  }
});

test("area images rotate by slug across all four variants", () => {
  for (const land of lands) {
    const used = new Set<number>();
    for (const area of areasForLand(land.slug)) {
      const variant = areaVariant(area);
      assert.equal(variant, variantForSlug(area.slug));
      assert.ok(variant >= 1 && variant <= 4);
      used.add(variant);
      assertPhoto(areaPhoto(land.slug, variant));
    }
    assert.deepEqual([...used].sort(), [1, 2, 3, 4], land.slug);
  }
});

test("all 25 cartridges keep a shared aspect and a file", () => {
  assert.equal(cartridges.length, 25);
  const seen = new Set<string>();
  for (const cartridge of cartridges) {
    assert.ok(!seen.has(cartridge.slug));
    seen.add(cartridge.slug);
    const file = path.join(publicRoot, cartridgeSrc(cartridge.slug).replace(/^\//, ""));
    const svg = fs.readFileSync(file, "utf8");
    assert.match(svg, /viewBox="0 0 1600 500"/);
    assert.match(svg, /#EDE4D2/);
  }
});

test("every optimised image is referenced by the guide", () => {
  const expected = new Set<string>();
  const add = (urlPath: string) => expected.add(urlPath.replace(/^\//, ""));
  for (const file of Object.values(BRAND)) add(file);
  add(OG_IMAGE.url);
  const photos = [
    ...([1, 2, 3] as const).map(heroPhoto),
    ...(["licensing", "animals", "armory", "areas"] as const).map(tilePhoto),
    ...states.map((state) => statePhoto(state.code)),
    ...lands.map((land) => landPhoto(land.slug)),
    ...animals.flatMap((animal) => [
      animalHeroPhoto(animal.slug),
      animalHabitatPhoto(animal.slug, 1),
      animalHabitatPhoto(animal.slug, 2),
    ]),
    ...posts.map((post) => blogPhoto(post.slug)),
    ...lands.flatMap((land) =>
      ([1, 2, 3, 4] as const).map((variant) => areaPhoto(land.slug, variant)),
    ),
  ];
  for (const photo of photos) {
    add(photo.src);
    add(photo.srcSet.split(" ")[0]);
  }
  for (const cartridge of cartridges) add(cartridgeSrc(cartridge.slug));

  const actual: string[] = [];
  const walk = (dir: string, prefix = "") => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const rel = path.join(prefix, entry.name);
      if (entry.isDirectory()) walk(path.join(dir, entry.name), rel);
      else actual.push(rel.split(path.sep).join("/"));
    }
  };
  walk(path.join(publicRoot, "images"), "images");
  const missing = [...expected].filter((file) => !actual.includes(file));
  const extra = actual.filter((file) => !expected.has(file));
  assert.deepEqual(missing, []);
  assert.deepEqual(extra, []);
});
