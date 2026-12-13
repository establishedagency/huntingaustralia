export type CartridgeKind = "rimfire" | "centrefire" | "shotgun";

export type Cartridge = {
  slug: string;
  name: string;
  kind: CartridgeKind;
  /** Horizontal shadow radius in the source SVG. Larger means a longer cartridge at the shared 12 px/mm scale. */
  shadow: number;
  note: string;
};

export const cartridgeKinds: { id: CartridgeKind; label: string }[] = [
  { id: "rimfire", label: "Rimfire" },
  { id: "centrefire", label: "Centrefire" },
  { id: "shotgun", label: "Shotgun" },
];

export const cartridges: Cartridge[] = [
  {
    slug: "22-lr",
    name: ".22 Long Rifle",
    kind: "rimfire",
    shadow: 158.4,
    note: "The small rimfire. Commonly used on rabbits at short range. It is not a deer cartridge.",
  },
  {
    slug: "17-hmr",
    name: ".17 HMR",
    kind: "rimfire",
    shadow: 211.8,
    note: "A fast, light rimfire used on small game and foxes where the distance is still modest.",
  },
  {
    slug: "22-wmr",
    name: ".22 WMR",
    kind: "rimfire",
    shadow: 211.8,
    note: "A step up from .22 Long Rifle for rabbits, hares and foxes. Still a rimfire, still not a deer round.",
  },
  {
    slug: "222-rem",
    name: ".222 Remington",
    kind: "centrefire",
    shadow: 330.6,
    note: "A classic Australian fox and small-game centrefire. Light for deer, and many deer rules expect more.",
  },
  {
    slug: "204-ruger",
    name: ".204 Ruger",
    kind: "centrefire",
    shadow: 349.2,
    note: "A varmint centrefire. Foxes and similar small animals are the honest use.",
  },
  {
    slug: "223-rem",
    name: ".223 Remington",
    kind: "centrefire",
    shadow: 350.4,
    note: "Widely owned for foxes, goats and pigs in some country. Whether it is enough, or lawful, for deer depends on the state and the land — do not assume it is.",
  },
  {
    slug: "12-gauge",
    name: "12 gauge",
    kind: "shotgun",
    shadow: 354,
    note: "The usual shotgun for ducks and quail, and the gauge state game reserves are written around. Non-toxic shot rules apply on those reserves.",
  },
  {
    slug: "20-gauge",
    name: "20 gauge",
    kind: "shotgun",
    shadow: 354,
    note: "A lighter shotgun than 12 gauge. On a state game reserve it still has to meet the shot and shotgun conditions of the notice.",
  },
  {
    slug: "22-250-rem",
    name: ".22-250 Remington",
    kind: "centrefire",
    shadow: 364.2,
    note: "A fast varmint cartridge, used on foxes. Not a general deer cartridge.",
  },
  {
    slug: "410-bore",
    name: ".410 bore",
    kind: "shotgun",
    shadow: 384,
    note: "The smallest of the three shotgun shells drawn here. Its length is why it does not look like a scaled-down 12 gauge. Check that a reserve’s shotgun rule actually allows it.",
  },
  {
    slug: "30-30-win",
    name: ".30-30 Winchester",
    kind: "centrefire",
    shadow: 394.8,
    note: "A short bush cartridge, traditionally in a lever rifle, used on deer in timber where the shot is close.",
  },
  {
    slug: "45-70-gov",
    name: ".45-70 Government",
    kind: "centrefire",
    shadow: 394.8,
    note: "A large, relatively slow cartridge used in thick country on large deer. The drawing shows the case, not a suggestion to use it.",
  },
  {
    slug: "243-win",
    name: ".243 Winchester",
    kind: "centrefire",
    shadow: 418.8,
    note: "A common lighter deer cartridge in Australia, also used on goats and pigs. Suitability still depends on the animal and the law in front of you.",
  },
  {
    slug: "7mm-08-rem",
    name: "7mm-08 Remington",
    kind: "centrefire",
    shadow: 429.6,
    note: "A short-action deer cartridge. Shown here only so its size can be compared with the others.",
  },
  {
    slug: "308-win",
    name: ".308 Winchester",
    kind: "centrefire",
    shadow: 432.6,
    note: "The general-purpose centrefire of Australian deer and pig hunting. Common is not the same as permitted on every reserve.",
  },
  {
    slug: "6-5-creedmoor",
    name: "6.5 Creedmoor",
    kind: "centrefire",
    shadow: 442.8,
    note: "A modern deer cartridge. The case is longer than a .308 and slimmer — the drawing is there so that difference is visible.",
  },
  {
    slug: "303-british",
    name: ".303 British",
    kind: "centrefire",
    shadow: 474,
    note: "The old Australian service cartridge, still encountered on deer. Older rifles have their own safety and storage obligations.",
  },
  {
    slug: "6-5x55-swedish",
    name: "6.5×55 Swedish",
    kind: "centrefire",
    shadow: 489,
    note: "A long-standing deer cartridge. Drawn at the same scale as the rest of the rack.",
  },
  {
    slug: "7mm-rem-mag",
    name: "7mm Remington Magnum",
    kind: "centrefire",
    shadow: 501,
    note: "A belted magnum used where shooters want more reach on deer. Reach does not relax a park boundary or a season date.",
  },
  {
    slug: "9-3x62-mauser",
    name: "9.3×62 Mauser",
    kind: "centrefire",
    shadow: 510,
    note: "A heavy deer cartridge, associated in Australia with large sambar. It is a tool for a lawful hunt, not a reason to take a longer or riskier shot.",
  },
  {
    slug: "270-win",
    name: ".270 Winchester",
    kind: "centrefire",
    shadow: 513.6,
    note: "A long-cased deer cartridge, common in Australian cupboards. Compare its length here with a .308.",
  },
  {
    slug: "30-06-springfield",
    name: ".30-06 Springfield",
    kind: "centrefire",
    shadow: 513.6,
    note: "A versatile deer and pig cartridge of similar length to the .270. The drawing keeps them honest against each other.",
  },
  {
    slug: "300-win-mag",
    name: ".300 Winchester Magnum",
    kind: "centrefire",
    shadow: 514.8,
    note: "A magnum used on larger deer and longer ranges. More cartridge is not more permission.",
  },
  {
    slug: "338-win-mag",
    name: ".338 Winchester Magnum",
    kind: "centrefire",
    shadow: 514.8,
    note: "A heavy magnum some sambar hunters choose. It belongs in the same scale rack so it can be seen against a .308, not instead of one.",
  },
  {
    slug: "375-hh-mag",
    name: ".375 H&H Magnum",
    kind: "centrefire",
    shadow: 554.4,
    note: "The longest cartridge in this set. It is here so a .22 Long Rifle is visibly the small one. It is a large-game cartridge, not a general recommendation.",
  },
];

export function getCartridge(slug: string): Cartridge | undefined {
  return cartridges.find((cartridge) => cartridge.slug === slug);
}

export function cartridgesByScale(): Cartridge[] {
  return [...cartridges].sort((a, b) => a.shadow - b.shadow || a.name.localeCompare(b.name));
}
