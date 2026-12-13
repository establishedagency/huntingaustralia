import type { LandSlug } from "./lands";
import type { StateCode } from "./states";

export type AnimalGroup = "deer" | "bird" | "pest";

export type Animal = {
  slug: string;
  name: string;
  scientific: string;
  group: AnimalGroup;
  alt: string;
  habitatAlt: [string, string];
  summary: string;
  field: string[];
  status: string;
  states: StateCode[];
  lands: LandSlug[];
};

export const animalGroups: { id: AnimalGroup; label: string }[] = [
  { id: "deer", label: "Deer" },
  { id: "bird", label: "Game birds" },
  { id: "pest", label: "Introduced animals" },
];

export const animals: Animal[] = [
  {
    slug: "sambar-deer",
    name: "Sambar deer",
    scientific: "Rusa unicolor",
    group: "deer",
    alt: "Sambar deer in wet forest. The banner keeps the left of the frame open for the title.",
    habitatAlt: [
      "Wet forest and steep country of the kind sambar use. Illustrative habitat, not a named block.",
      "A second habitat photograph for sambar: gullies and thick cover. Not a map of a hunting area.",
    ],
    summary:
      "The large deer of Victoria’s forests and the eastern ranges. Sambar are why most public-land deer hunting in the state exists.",
    field: [
      "Sambar are a game species in Victoria. They may be hunted in state forest during the open season, and by stalking inside the designated deer areas of certain parks. They are not a general animal of state game reserves — Ewings Morass is the reserve exception.",
      "Dogs are part of sambar hunting in some state forests and are prohibited in the parks. Hound-hunting closures around Marysville, Merrijig and Jamieson do not, by themselves, close those forests to stalking. Read both notices.",
      "New South Wales has sambar in places, under that state’s permission system. Do not treat a Victorian game licence as access north of the border.",
    ],
    status: "Game deer in Victoria. Elsewhere, a local rule — not this page.",
    states: ["vic", "nsw"],
    lands: ["state-forest", "designated-deer-area", "park", "state-game-reserve"],
  },
  {
    slug: "red-deer",
    name: "Red deer",
    scientific: "Cervus elaphus",
    group: "deer",
    alt: "Red deer, banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Open forest and edge country of the kind associated with red deer. Illustrative, not a named block.",
      "A second habitat photograph for red deer. Not a picture of a specific reserve.",
    ],
    summary:
      "A herd deer of the edges: plantations, farmland margins and some forest. Less the deep wet gullies, more the country that opens up.",
    field: [
      "In Victoria, red deer are a game species and may be hunted where deer hunting is open, including the park zones that allow all game deer rather than sambar alone.",
      "They are also part of the deer conversation in South Australia, Queensland and New South Wales. Each of those is a different permission. A species account does not travel with you.",
    ],
    status: "Game deer where a state lists them. Confirm the state.",
    states: ["vic", "nsw", "qld", "sa"],
    lands: ["state-forest", "designated-deer-area", "park"],
  },
  {
    slug: "fallow-deer",
    name: "Fallow deer",
    scientific: "Dama dama",
    group: "deer",
    alt: "Fallow deer, banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Woodland and pasture edge of the kind fallow deer use. Illustrative habitat, not a named block.",
      "A second habitat photograph for fallow deer. Not a map of a hunting area.",
    ],
    summary:
      "The spotted or dark deer of woodland and farmland edges. In Tasmania, fallow are the deer. On the mainland they are one of six.",
    field: [
      "Tasmania’s game management is built around fallow deer. Victorian seasons, Victorian parks and Victorian licences do not apply there.",
      "In Victoria they are a game species on the deer estate: state forest in season, and the park zones that allow all game deer. They turn up in South Australia and New South Wales under those states’ own rules.",
    ],
    status: "Game deer in Victoria and the centre of Tasmania’s deer system.",
    states: ["vic", "tas", "nsw", "sa"],
    lands: ["state-forest", "designated-deer-area", "park"],
  },
  {
    slug: "hog-deer",
    name: "Hog deer",
    scientific: "Axis porcinus",
    group: "deer",
    alt: "Hog deer, banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Coastal and wetland fringe of the kind hog deer use. Illustrative, not a named reserve.",
      "A second habitat photograph for hog deer country. Not a picture of a specific state game reserve.",
    ],
    summary:
      "The small deer of coastal Gippsland. The season and the places are narrow on purpose.",
    field: [
      "In Victoria, hog deer hunting on public land is concentrated on six state game reserves — Jack Smith Lake, Dowd Morass, Ewings Morass, Clydebank Morass, Heart Morass and Lake Coleman — and on defined sections of a few coastal parks, including parts of Gippsland Lakes and Nooramunga.",
      "In the Alpine National Park and Avon Wilderness Park, hog deer may only be hunted in April, not across the longer deer-stalking season that applies to other deer there.",
      "This is the species where a generic “deer season” does the most damage. Use the hog deer notice.",
    ],
    status: "Game deer in Victoria, on a short list of places and dates.",
    states: ["vic"],
    lands: ["state-game-reserve", "park", "designated-deer-area"],
  },
  {
    slug: "rusa-deer",
    name: "Rusa deer",
    scientific: "Rusa timorensis",
    group: "deer",
    alt: "Rusa deer, banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Forest and woodland edge of the kind rusa use. Illustrative habitat, not a named block.",
      "A second habitat photograph for rusa deer. Not a map of a hunting area.",
    ],
    summary:
      "A tropical deer, established in parts of New South Wales and Queensland, and listed among Victoria’s game deer where they occur.",
    field: [
      "Rusa are not the deer of the Victorian high country. Where Victoria’s park notices say “all game deer”, rusa are included. Where a notice says sambar only — parts of Lake Eildon and the Mitchell — they are not.",
      "In New South Wales and Queensland they are a local population under those states’ permission systems, which are mostly private land or a written public-land permission. There is no shared eastern-seaboard season.",
    ],
    status: "Game deer on the Victorian list. A local population elsewhere.",
    states: ["vic", "nsw", "qld"],
    lands: ["state-forest", "designated-deer-area", "park"],
  },
  {
    slug: "chital-deer",
    name: "Chital deer",
    scientific: "Axis axis",
    group: "deer",
    alt: "Chital deer, banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Lighter woodland of the kind associated with chital. Illustrative, not a named block.",
      "A second habitat photograph for chital deer. Not a picture of a specific hunting area.",
    ],
    summary:
      "The spotted axis deer. In Australia they are a northern and inland herd deer more than a high-country animal.",
    field: [
      "Victoria lists chital among the game deer, so the “all game deer” park zones include them. They are not the animal most Victorian public-land hunters are walking for.",
      "Queensland and New South Wales hold the populations people usually mean. Access there is landholder permission or a declared public-land permission, not a Victorian game licence.",
    ],
    status: "Game deer where the state lists them. Confirm which state you are in.",
    states: ["vic", "nsw", "qld"],
    lands: ["state-forest", "designated-deer-area", "park"],
  },
  {
    slug: "game-ducks",
    name: "Game ducks",
    scientific: "Several native species",
    group: "bird",
    alt: "Game ducks over wetland. The banner keeps the left of the frame calm for the title.",
    habitatAlt: [
      "A wetland of the kind used by game ducks. Illustrative habitat, not a named state game reserve.",
      "A second wetland photograph for game ducks. Not a picture of a specific reserve.",
    ],
    summary:
      "Native ducks hunted in a declared open season. In Victoria that season is on state game reserves and other listed waters, and it is modified every year.",
    field: [
      "Victoria’s duck season is a notice: dates, bag, species, and reserves that are closed. Non-toxic shot and the shotgun rules for state game reserves are part of the notice, not optional colour.",
      "South Australia declares its own duck season when it declares one. New South Wales does not offer a Victorian-style public duck season. On Lake Hume and Lake Mulwala the state border is the southern bank of the Murray — the northern water is not Victoria.",
      "A few coastal parks (Cape Conran’s Sydenham Inlet, parts of Gippsland Lakes, Nooramunga, Lake Albacutya) allow duck hunting in defined sections. The park is not thereby a state game reserve.",
    ],
    status: "Game, in a declared season, on listed water. Not a standing right.",
    states: ["vic", "sa"],
    lands: ["state-game-reserve", "park"],
  },
  {
    slug: "stubble-quail",
    name: "Stubble quail",
    scientific: "Coturnix pectoralis",
    group: "bird",
    alt: "Stubble quail country. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Grassland and stubble of the kind stubble quail use. Illustrative, not a named farm or reserve.",
      "A second habitat photograph for stubble quail. Not a map of a hunting area.",
    ],
    summary:
      "The only native quail that may be hunted in Victoria. Most of that hunting is on private stubble, with permission. A short list of state game reserves is the public exception.",
    field: [
      "Sixteen Victorian state game reserves are open to stubble quail hunting, including Heart Morass, Dowd Morass, Blond Bay, Jack Smith Lake, Clydebank Morass, Jones Bay, Lake Coleman and Macleod Morass. The full list is the GMA’s, and it is the list that counts.",
      "Private stubble needs the landholder. A game licence is not a right to walk a paddock.",
      "South Australia has its own quail arrangements, declared when they are declared. Do not assume the Victorian reserve list applies in another state.",
    ],
    status: "Game bird. Public land is the exception, not the pattern.",
    states: ["vic", "sa"],
    lands: ["state-game-reserve"],
  },
  {
    slug: "introduced-game-birds",
    name: "Introduced game birds",
    scientific: "Pheasant, partridge and others",
    group: "bird",
    alt: "Introduced game birds. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Farm and grassland edge of the kind used by introduced game birds. Illustrative, not a named property.",
      "A second habitat photograph for introduced game birds. Not a picture of a specific farm.",
    ],
    summary:
      "Pheasants, partridges and similar birds. In Victoria they are mostly birds of licensed game-bird farms, not a public-land season.",
    field: [
      "The GMA is plain about this: most introduced game birds are found on licensed game bird farms. They are not a reason to walk a state forest.",
      "If you are hunting them, the permission is the farm’s. Treat the visit as private land with a host, because that is what it is.",
    ],
    status: "Game birds, almost entirely on licensed farms.",
    states: ["vic"],
    lands: [],
  },
  {
    slug: "red-fox",
    name: "Red fox",
    scientific: "Vulpes vulpes",
    group: "pest",
    alt: "Red fox. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Farmland and forest edge of the kind foxes use. Illustrative habitat, not a named block.",
      "A second habitat photograph for red fox. Not a map of a hunting area.",
    ],
    summary:
      "An introduced predator, hunted as a pest on land where pest hunting is allowed. Parks are mostly not that land.",
    field: [
      "In Victorian state forest and on unoccupied Crown land, pest animals including foxes may be hunted outside the constraints that apply to game — but the deer closures, catchment closures and safety rules still apply.",
      "On state game reserves, foxes may be hunted only during the duck open season, with the shotgun rules that apply to ducks, and only by someone entitled to hunt duck there.",
      "Inside the deer-hunting parks, pest animals must not be hunted. Lake Albacutya is the published exception that allows foxes. A deer zone is not a fox zone.",
    ],
    status: "Declared pest where the state says so. Not game, and not allowed on most parks.",
    states: ["vic", "nsw", "sa", "wa", "tas"],
    lands: ["state-forest", "crown-land", "state-game-reserve"],
  },
  {
    slug: "european-rabbit",
    name: "European rabbit",
    scientific: "Oryctolagus cuniculus",
    group: "pest",
    alt: "European rabbit. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Open country and warrens of the kind rabbits use. Illustrative, not a named block.",
      "A second habitat photograph for European rabbits. Not a picture of a specific property.",
    ],
    summary:
      "The common introduced rabbit. Legal to hunt where pest animals are legal to hunt, which is a land question first.",
    field: [
      "State forest and unoccupied Crown land in Victoria are the broad public answer. Private land needs the landholder, every time.",
      "State game reserves allow rabbits only in the duck season, under the duck shotgun rules. Deer-hunting parks do not allow rabbit hunting, apart from the specific permission at Lake Albacutya.",
    ],
    status: "Introduced pest. Permission follows the land, not the animal.",
    states: ["vic", "nsw", "sa", "wa", "tas", "qld"],
    lands: ["state-forest", "crown-land", "state-game-reserve"],
  },
  {
    slug: "european-hare",
    name: "European hare",
    scientific: "Lepus europaeus",
    group: "pest",
    alt: "European hare. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Open grassland of the kind hares use. Illustrative habitat, not a named paddock.",
      "A second habitat photograph for European hares. Not a map of a hunting area.",
    ],
    summary:
      "The open-country hare. Often spoken of with rabbits, and often under the same pest rules — but not always on the same reserve.",
    field: [
      "In Victoria, hares follow the rabbit pattern on state forest and unoccupied Crown land, and the same duck-season shotgun limit on state game reserves.",
      "They are not a game species with a game season of their own. Do not borrow duck or deer dates for them except where a reserve rule explicitly mentions hares.",
    ],
    status: "Introduced pest. Land and method still have to match the notice.",
    states: ["vic", "nsw", "sa", "tas"],
    lands: ["state-forest", "crown-land", "state-game-reserve"],
  },
  {
    slug: "feral-pig",
    name: "Feral pig",
    scientific: "Sus scrofa",
    group: "pest",
    alt: "Feral pig. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Wetland fringe and thick cover of the kind feral pigs use. Illustrative, not a named block.",
      "A second habitat photograph for feral pigs. Not a picture of a specific hunting area.",
    ],
    summary:
      "A widespread feral animal of wetlands, crops and forest. Public-land access is real in some states and almost absent in the parks people assume are open.",
    field: [
      "Victorian state forest and unoccupied Crown land can allow pig hunting as pest control. State game reserves do not. The deer parks do not. A deer-stalking permission is not a pig permission.",
      "New South Wales, Queensland and the Northern Territory are where a lot of pig hunting actually happens, almost always on private land with the landholder or under a written public-land permission. There is no national pig season.",
    ],
    status: "Feral pest. Illegal on Victorian state game reserves and on the deer-hunting parks.",
    states: ["vic", "nsw", "qld", "nt", "sa"],
    lands: ["state-forest", "crown-land"],
  },
  {
    slug: "feral-goat",
    name: "Feral goat",
    scientific: "Capra hircus",
    group: "pest",
    alt: "Feral goat. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Rocky, dry hill country of the kind feral goats use. Illustrative, not a named range.",
      "A second habitat photograph for feral goats. Not a map of a hunting area.",
    ],
    summary:
      "An introduced animal of rough hill country, rangelands and some forest. Often hunted on private land.",
    field: [
      "The Victorian public-land position matches pigs: possible on state forest and unoccupied Crown land, not on state game reserves, not in the deer parks.",
      "Western Australia, New South Wales, Queensland and South Australia all have goat populations. The permission is local. A species page from Victoria does not open a station.",
    ],
    status: "Feral pest. Access is the landholder or the published public tenure — not the animal.",
    states: ["vic", "nsw", "qld", "sa", "wa"],
    lands: ["state-forest", "crown-land"],
  },
  {
    slug: "feral-cat",
    name: "Feral cat",
    scientific: "Felis catus",
    group: "pest",
    alt: "Feral cat. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Country of the kind feral cats hunt in. Illustrative habitat, not a named block.",
      "A second habitat photograph for feral cats. Not a picture of a specific reserve.",
    ],
    summary:
      "A serious introduced predator. Controlling cats is not a general recreational season, and it is not allowed in most parks.",
    field: [
      "Do not treat a cat as a fox. Victoria’s deer-hunting parks prohibit pest hunting. Lake Albacutya is a published exception that names cats. Everywhere else, assume a park is closed.",
      "On private land you need the landholder. On public land you need the tenure to actually allow pest animals, and you need to be sure the animal is a feral cat rather than someone’s animal at the edge of a town. When it is ambiguous, it is not a shot.",
    ],
    status: "Feral pest in limited, named situations. Not an open season.",
    states: ["vic", "sa", "wa"],
    lands: ["state-forest", "crown-land"],
  },
  {
    slug: "wild-dog-dingo",
    name: "Wild dog and dingo",
    scientific: "Canis familiaris and Canis dingo",
    group: "pest",
    alt: "Wild dog and dingo. Banner photograph with open space on the left for the title.",
    habitatAlt: [
      "Forest and range country of the kind wild dogs and dingoes use. Illustrative, not a named block.",
      "A second habitat photograph for wild dogs and dingoes. Not a map of where control is allowed.",
    ],
    summary:
      "Two animals people conflate, and the law often does not. Dingoes are protected in parts of Victoria. Wild dogs are declared pests in others. This page is not a permit for either.",
    field: [
      "In north-west Victoria the dingo has protection that does not apply to a wild dog on an eastern grazing boundary. The difference is geographic and legal. If you cannot say which animal the notice is about, and which side of the line you are on, do not hunt.",
      "Deer-hunting parks are not a wild-dog ground. State forest pest rules are not a dingo rule. Private land still needs the landholder, and a control program may be the only lawful path.",
      "Other states draw the line differently again. Use the state authority. Do not use a photograph.",
    ],
    status: "Protected in some places, declared in others. Read the notice for the place you are standing.",
    states: ["vic", "nsw", "qld", "sa", "nt", "wa"],
    lands: ["state-forest", "crown-land"],
  },
];

export function getAnimal(slug: string): Animal | undefined {
  return animals.find((animal) => animal.slug === slug);
}

export function animalsInGroup(group: AnimalGroup): Animal[] {
  return animals.filter((animal) => animal.group === group);
}
