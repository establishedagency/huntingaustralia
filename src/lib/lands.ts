export type LandSlug =
  | "state-forest"
  | "state-game-reserve"
  | "designated-deer-area"
  | "park"
  | "crown-land";

export type LandRecord = {
  slug: LandSlug;
  name: string;
  alt: string;
  lede: string;
  body: string[];
};

export const lands: LandRecord[] = [
  {
    slug: "state-forest",
    name: "State forest",
    alt: "A gravel road bending through tall, sunlit eucalypt forest.",
    lede: "The ordinary public forest. In Victoria, game in season and many pest animals are allowed here — with local closures that the map, not this page, decides.",
    body: [
      "State forest is multiple-use public land. People cut firewood, ride, camp and work in the same places hunters walk. That is the character of it, and it is why a quiet stalk still has to assume someone else is on the track.",
      "In Victoria the Game Management Authority treats state forest, the Cobboboonee and Otway forest parks, and other unoccupied Crown land as the broad public estate where game may be hunted in season and pest animals may be hunted at other times. Some forests, and some seasons, are closed to deer hunting or to hounds. Warburton, parts of the Marysville and Jamieson country, Halls Gap and Mount Timbertop are examples of closures that catch people using an old habit.",
      "From 5 October 2026 a large area of former state forest in Victoria’s Central West became national park. Hunting is not permitted in Mount Buangor National Park. Deer stalking continues only in designated parts of Wombat–Lerderderg National Park and Pyrenees National Park, and only in the published window. If your map still says “Wombat State Forest” or “Mount Cole State Forest”, it is out of date.",
    ],
  },
  {
    slug: "state-game-reserve",
    name: "State game reserve",
    alt: "A misty wetland with standing dead trees, reeds, and ducks on still water.",
    lede: "Wetland reserves managed for game. Duck hunting can occur on them in the open season. They are not a general pest-animal ground.",
    body: [
      "State game reserves are the public wetlands. All of them can host duck hunting during a declared open season, and seasons are shortened or closed reserve by reserve. Sixteen of them are open to stubble quail hunting. Six — Jack Smith Lake, Dowd Morass, Ewings Morass, Clydebank Morass, Heart Morass and Lake Coleman — are open to hog deer in the hog deer season. Ewings Morass is the one also open to sambar.",
      "Foxes, hares and rabbits may be hunted on a state game reserve only during the duck open season, with the shotguns and non-toxic shot allowed for ducks, and only by someone entitled to hunt duck there. Pigs, goats and other pests are not part of that arrangement. A Registration of Interest to hunt pest animals on Crown land does not open a state game reserve.",
      "Tower Hill, near Warrnambool, is closed to hunting every day between 9am and 5pm. That kind of local rule is why the reserve page is a starting point and the current notice is the authority.",
    ],
  },
  {
    slug: "designated-deer-area",
    name: "Designated deer area",
    alt: "A ferny, mist-filled gully of tall eucalypts, the character of deer country in a park.",
    lede: "A mapped zone inside a park where deer stalking is allowed, and almost everything else is not.",
    body: [
      "Most national, state, wilderness, coastal and regional parks in Victoria are closed to hunting. The exception is a published zone, a published species and a published season. That zone is what this guide calls a designated deer area.",
      "Inside those zones the method is stalking. Dogs are not used to hunt deer. Pest animals are not hunted. Firearms stay unloaded within 100 metres of a designated camp or picnic area. Reference areas, wilderness zones and the western side of the Snowy River are the sort of exclusion that does not show up in a species list — only on the map.",
      "The Alpine National Park, Avon Wilderness Park, the east of Thomson Valley Road in Baw Baw, parts of Lake Eildon, the east bank of the Mitchell, Errinundra, the east of the Snowy, Tara Range, and designated parts of Wombat–Lerderderg and the Pyrenees are the places this category refers to. The dates are not all the same.",
    ],
  },
  {
    slug: "park",
    name: "Park",
    alt: "Forested ranges receding to the horizon, seen from a rocky high-country lookout.",
    lede: "A park is closed unless a notice says a defined part of it is open. The notice is narrower than the park boundary.",
    body: [
      "“National park” is not a hunting category. It is a tenure that is closed, with a short list of exceptions administered with Parks Victoria and regulated by the Game Management Authority.",
      "Where an exception exists it is usually deer, by stalking, in part of the park, between two dates. A few coastal parks add duck, quail or hog deer in defined sections. Lake Albacutya is the outlier that also allows rabbits, foxes and cats. Everywhere else on the park list, pest animals stay off the permission.",
      "Alpine resorts are closed. Carrying a firearm through a resort is a transport rule, not a hunting rule. New parks declared in the Central West in October 2026 took former state forest out of the open column. Read the park page here as a pointer, then read the park’s own notice.",
    ],
  },
  {
    slug: "crown-land",
    name: "Unoccupied Crown land",
    alt: "River red gums along a slow brown river, the character of unreserved Crown land.",
    lede: "Crown land that is not reserved, leased or licensed. It is a real category, and it is smaller than the words suggest.",
    body: [
      "Unoccupied Crown land means Crown land that is not a park, not a reserve, and not under a lease or licence. In Victoria it sits with state forest: game in season, pest animals at other times, subject to local restrictions and to the closures the GMA publishes.",
      "Leased Crown land needs the lessee’s permission. Licensed Crown land is more open for a licensed game hunter, with an important exception for road and riparian licences under the Land Act. “Crown land” on a parish plan is not a synonym for any of those three.",
      "These pages do not name a single paddock. Unoccupied Crown land rarely has a brand name. The photograph is the character of the tenure, not a picture of a block you can navigate to.",
    ],
  },
];

export function getLand(slug: string): LandRecord | undefined {
  return lands.find((land) => land.slug === slug);
}
