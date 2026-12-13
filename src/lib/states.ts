export type StateCode = "vic" | "nsw" | "qld" | "sa" | "wa" | "tas" | "nt" | "act";

export type StateRecord = {
  code: StateCode;
  name: string;
  short: string;
  alt: string;
  authority: string;
  url: string;
  summary: string;
  how: string[];
};

export const states: StateRecord[] = [
  {
    code: "vic",
    name: "Victoria",
    short: "VIC",
    alt: "Snow gums and layered ranges above a fog-filled valley, the Victorian high country.",
    authority: "Game Management Authority",
    url: "https://www.gma.vic.gov.au/",
    summary:
      "Victoria is the state with a public game-hunting system: a game licence for deer, duck and stubble quail, and a separate set of rules for where each species may be hunted.",
    how: [
      "A Victorian game licence is not a firearms licence, and neither one is permission to enter private land. They are three different things.",
      "On public land the map matters more than the species. State forest, state game reserves, some parks and unoccupied Crown land are not interchangeable. From 5 October 2026, new Central West parks — including Mount Buangor National Park — are closed to hunting except for seasonal deer stalking in designated parts of Wombat–Lerderderg and Pyrenees national parks.",
      "Seasons are published by the Game Management Authority. A date that was true last year is not a permit.",
    ],
  },
  {
    code: "nsw",
    name: "New South Wales",
    short: "NSW",
    alt: "Forested ridges stepping back into blue haze, characteristic of the New South Wales ranges.",
    authority: "NSW Department of Primary Industries — Hunting",
    url: "https://www.dpi.nsw.gov.au/hunting",
    summary:
      "Public-land hunting in New South Wales is a written-permission system. The R-licence is the usual permission for declared public land, and it is not a Victorian game licence under another name.",
    how: [
      "Most recreational hunting that people picture — deer, pigs, goats — happens on private land with the landholder’s permission, or on declared public land under a current R-licence and the conditions on that forest.",
      "Duck hunting is not a standing public season in the Victorian sense. Do not carry a Victorian duck assumption across the Murray.",
      "The forest you want and the species you want are both on the permission. One without the other is not access.",
    ],
  },
  {
    code: "qld",
    name: "Queensland",
    short: "QLD",
    alt: "Open tropical woodland with termite mounds and scattered eucalypts on red soil.",
    authority: "Queensland Government",
    url: "https://www.qld.gov.au/",
    summary:
      "Queensland does not run a public game-licence system like Victoria. Recreational hunting is mostly on private land, with the landholder, or through a specific pest-control arrangement.",
    how: [
      "Rusa, chital, red and fallow deer, and feral pigs and goats, are part of the hunting conversation in parts of the state. That is not the same thing as a public reserve being open.",
      "National parks and other conservation tenures are not a default hunting ground. If a page does not name a permission, assume you do not have one.",
    ],
  },
  {
    code: "sa",
    name: "South Australia",
    short: "SA",
    alt: "River red gums along a dry, stony creek bed, with arid hills behind.",
    authority: "Department for Environment and Water",
    url: "https://www.environment.sa.gov.au/",
    summary:
      "South Australia declares open seasons for some game — notably ducks and stubble quail when a season is actually open — and treats a lot of other hunting as private-land or destruction-permit work.",
    how: [
      "An open season is a notice, not a tradition. If the notice is not current, the season is not open.",
      "Fallow deer and other deer occur in parts of the state. Public access is the exception. Start with the landholder or the published reserve rule, not with a species page.",
    ],
  },
  {
    code: "wa",
    name: "Western Australia",
    short: "WA",
    alt: "Pale-barked eucalypts standing in open woodland over red ground.",
    authority: "Department of Biodiversity, Conservation and Attractions",
    url: "https://www.dbca.wa.gov.au/",
    summary:
      "Western Australia is not a public-land game state. Recreational hunting is largely on private property with permission. Public land is tightly limited.",
    how: [
      "Feral goats, pigs and foxes are the animals people ask about. A species being a pest is not permission to hunt it on a reserve.",
      "If you cannot point at the permission and the property boundary, you are not ready to go.",
    ],
  },
  {
    code: "tas",
    name: "Tasmania",
    short: "TAS",
    alt: "A button-grass plain in front of a clouded dolerite peak, typical of highland Tasmania.",
    authority: "Department of Natural Resources and Environment Tasmania",
    url: "https://nre.tas.gov.au/wildlife-management",
    summary:
      "Tasmania’s deer story is fallow deer, under a game-management system that is its own. Wallaby hunting is a separate, important part of the state and is outside the species list on this site.",
    how: [
      "Do not import Victorian sambar country, or Victorian seasons, onto a Tasmanian map. The deer, the dates and the land are different.",
      "Public land, private land and reserved land are published separately. Read the current game booklet before you travel.",
    ],
  },
  {
    code: "nt",
    name: "Northern Territory",
    short: "NT",
    alt: "Spinifex and sparse trees in front of a red sandstone escarpment.",
    authority: "Northern Territory Government",
    url: "https://nt.gov.au/",
    summary:
      "The Territory’s hunting is mostly feral animals — pigs among them — on land where you have a right to be. It is not a southern game-licence system.",
    how: [
      "Parks and Indigenous land have their own rules. A general interest in pig hunting is not access.",
      "Water buffalo and other large ferals sit outside this guide’s species list. They do not inherit the rules of a deer page.",
    ],
  },
  {
    code: "act",
    name: "Australian Capital Territory",
    short: "ACT",
    alt: "Frosted grassland falling into a forested, mist-filled valley at dawn.",
    authority: "ACT Environment, Planning and Sustainable Development",
    url: "https://www.environment.act.gov.au/",
    summary:
      "The ACT is small, and public-land recreational hunting is generally not available. Most of the territory’s reserves are conservation land.",
    how: [
      "Do not treat Namadgi, or any other ACT reserve, as an extension of a New South Wales state forest.",
      "If you hunt, it will almost certainly be outside the ACT, under that other place’s rules.",
    ],
  },
];

export function getState(code: string): StateRecord | undefined {
  return states.find((state) => state.code === code);
}

export function stateName(short: string): string {
  return states.find((state) => state.short === short)?.name ?? short;
}
