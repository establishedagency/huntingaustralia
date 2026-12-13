import type { LandSlug } from "./lands";
import { variantForSlug } from "./media";

export type Area = {
  slug: string;
  name: string;
  land: LandSlug;
  locality: string;
  summary: string;
  rule: string;
};

export const areas: Area[] = [
  {
    slug: "toolangi-state-forest",
    name: "Toolangi State Forest",
    land: "state-forest",
    locality: "East of Kinglake, central highlands, Victoria",
    summary:
      "Wet forest on the east side of the Kinglake ranges. It stayed state forest when the Central West parks were declared in October 2026.",
    rule: "Game in season and pest animals under the state-forest rules. Melbourne’s water catchments nearby are closed — the catchment boundary is not the forest boundary.",
  },
  {
    slug: "erica-state-forest",
    name: "Erica State Forest",
    land: "state-forest",
    locality: "Around Erica and Walhalla, Gippsland, Victoria",
    summary:
      "Steep, mined and forested country north of the Latrobe valley, used by sambar hunters who are stalking rather than driving a ridge in the Alpine National Park.",
    rule: "State-forest rules apply. Confirm it has not been folded into a park notice, and confirm any hound or seasonal road closure before you leave the bitumen.",
  },
  {
    slug: "noojee-state-forest",
    name: "Noojee State Forest",
    land: "state-forest",
    locality: "North of Noojee, West Gippsland, Victoria",
    summary:
      "Foothill forest between the Baw Baw plateau and the Latrobe. Easy to confuse with the national park next door, which is a different permission.",
    rule: "The forest is not the Baw Baw National Park deer area east of Thomson Valley Road. Cross the tenure line and the rules change.",
  },
  {
    slug: "tallarook-state-forest",
    name: "Tallarook State Forest",
    land: "state-forest",
    locality: "South of Seymour, Victoria",
    summary:
      "A drier, more accessible forest north of Melbourne. The sort of state forest people use for a day, which is also why other people are in it.",
    rule: "State-forest rules. It is not a closed water catchment, and it is not a park. Local closures still have to be checked on the current deer map.",
  },
  {
    slug: "colquhoun-state-forest",
    name: "Colquhoun State Forest",
    land: "state-forest",
    locality: "North of Lakes Entrance, East Gippsland, Victoria",
    summary:
      "Coastal-range forest above the Gippsland Lakes. Deer and, where pest hunting is allowed, pigs are the animals people ask about.",
    rule: "State forest, not Gippsland Lakes Coastal Park. The park’s duck, quail and hog deer sections are a separate permission.",
  },
  {
    slug: "nunniong-state-forest",
    name: "Nunniong State Forest",
    land: "state-forest",
    locality: "East of Omeo, Victoria",
    summary:
      "High, remote forest on the edge of the Alpine country. Access is a seasonal-road question as much as a hunting question.",
    rule: "State-forest rules until the map says you have entered the Alpine National Park. The park season is shorter and stalking-only.",
  },
  {
    slug: "otway-forest-park",
    name: "Otway Forest Park",
    land: "state-forest",
    locality: "Otway Ranges, south-west Victoria",
    summary:
      "The GMA names the Otway Forest Park alongside state forest as country where game may be hunted in season and pest animals at other times.",
    rule: "Forest park, not the Great Otway National Park. The national park is a different colour on the map and is not open because the forest park is.",
  },
  {
    slug: "cobboboonee-forest-park",
    name: "Cobboboonee Forest Park",
    land: "state-forest",
    locality: "North of Portland, far south-west Victoria",
    summary:
      "The other forest park the GMA lists with state forest. Wet, western forest, a long way from sambar country in the east.",
    rule: "Treated with state forest for hunting, not with a national park. Confirm the boundary with Cobboboonee National Park before you rely on that.",
  },
  {
    slug: "big-river-state-forest",
    name: "Big River State Forest",
    land: "state-forest",
    locality: "Upper Goulburn, north of the Eildon country, Victoria",
    summary:
      "Forest on the Big River, in the sambar country north of Lake Eildon. The national park on the lake is a different, narrower permission.",
    rule: "State-forest rules. Lake Eildon National Park allows sambar only in certain south-eastern sections, and only from the first Saturday after Easter until 30 November.",
  },
  {
    slug: "heart-morass",
    name: "Heart Morass State Game Reserve",
    land: "state-game-reserve",
    locality: "About 5 km east of Sale, Victoria",
    summary:
      "A Gippsland wetland on the hog deer list and on the sixteen-reserve quail list. Duck hunting follows the declared season.",
    rule: "Hog deer in the hog deer season. Quail when the reserve list applies. Foxes, hares and rabbits only during the duck season, under the duck shotgun rules.",
  },
  {
    slug: "dowd-morass",
    name: "Dowd Morass State Game Reserve",
    land: "state-game-reserve",
    locality: "About 10 km south-east of Sale, Victoria",
    summary:
      "The morass south-east of Sale. Same Gippsland cluster as Heart Morass, and on the same hog deer and quail lists.",
    rule: "Duck in the open season, hog deer in the hog deer season, quail on the published reserve list. Not a pig or goat reserve.",
  },
  {
    slug: "blond-bay",
    name: "Blond Bay State Game Reserve",
    land: "state-game-reserve",
    locality: "About 20 km south of Bairnsdale, Victoria",
    summary:
      "A Gippsland reserve south of Bairnsdale, on the stubble quail list. It is not one of the six hog deer reserves.",
    rule: "Duck and, in season, quail. Hog deer are not listed here. Pest animals only under the duck-season shotgun conditions.",
  },
  {
    slug: "jack-smith-lake",
    name: "Jack Smith Lake State Game Reserve",
    land: "state-game-reserve",
    locality: "About 30 km east of Yarram, Victoria",
    summary:
      "Coastal reserve east of Yarram, and one of the six open to hog deer. The coast here is also close to park tenures with their own rules.",
    rule: "Hog deer in season, duck in the duck season, quail on the reserve list. Do not let the reserve boundary blur into Nooramunga without reading that park’s section.",
  },
  {
    slug: "clydebank-morass",
    name: "Clydebank Morass State Game Reserve",
    land: "state-game-reserve",
    locality: "About 12 km north-east of Sale, Victoria",
    summary:
      "The third of the Sale morasses on the hog deer list. Hunters treat the three as a district; the regulations still name them one by one.",
    rule: "Hog deer, duck and quail under the state game reserve notices. Pest hunting does not expand because a neighbouring morass is open.",
  },
  {
    slug: "jones-bay",
    name: "Jones Bay State Game Reserve",
    land: "state-game-reserve",
    locality: "About 5 km south of Bairnsdale, Victoria",
    summary:
      "A reserve on the Mitchell River approach to the lakes, south of Bairnsdale. On the quail list. Not a hog deer reserve.",
    rule: "Duck and quail under the reserve rules. The Mitchell River National Park deer zone, east of the river and south of Hortons and Calvi Tracks, is a different place.",
  },
  {
    slug: "lake-coleman",
    name: "Lake Coleman State Game Reserve",
    land: "state-game-reserve",
    locality: "About 20 km east of Sale, Victoria",
    summary:
      "East of Sale, and the sixth name on the hog deer reserve list. Often reached by people who are also looking at the lakes parks.",
    rule: "Hog deer in the hog deer season. The Gippsland Lakes Coastal Park needs its own sections, and a Parks Victoria permit for a hide.",
  },
  {
    slug: "macleod-morass",
    name: "Macleod Morass State Game Reserve",
    land: "state-game-reserve",
    locality: "Beside Bairnsdale, Victoria",
    summary:
      "The morass at Bairnsdale, on the quail list and close to town. Proximity to houses is the practical constraint.",
    rule: "Duck and quail under the notices. It is not a hog deer reserve. Built-up edges make the safety rule — know what is beyond — the whole hunt.",
  },
  {
    slug: "ewings-morass",
    name: "Ewings Morass State Game Reserve",
    land: "state-game-reserve",
    locality: "East Gippsland coast, Victoria",
    summary:
      "The state game reserve the GMA singles out for sambar as well as hog deer. That is unusual, and it is specific to this reserve.",
    rule: "Sambar and hog deer in their seasons, plus the duck rules. Being the sambar exception does not make every other reserve a sambar reserve.",
  },
  {
    slug: "alpine-deer-hunting-area",
    name: "Alpine National Park deer hunting area",
    land: "designated-deer-area",
    locality: "Victorian Alps",
    summary:
      "The large designated deer area inside the Alpine National Park. All game deer, stalking only, in the parts of the park the notice covers.",
    rule: "Generally 15 February to 15 December. Hog deer only in April. No dogs for deer. No pest animals. Wilderness zones, reference areas and the resort villages are not part of the area.",
  },
  {
    slug: "wonnangatta",
    name: "Wonnangatta",
    land: "designated-deer-area",
    locality: "Wonnangatta Valley, Alpine National Park, Victoria",
    summary:
      "The valley people mean when they say they are stalking in the Alpine park. It sits inside the park’s deer area, not beside it.",
    rule: "Park stalking rules, not state-forest rules. The seasonal road, not the season date, is what usually stops a trip.",
  },
  {
    slug: "dargo-high-plains",
    name: "Dargo High Plains",
    land: "designated-deer-area",
    locality: "South of the Hotham road, Alpine National Park, Victoria",
    summary:
      "High plains and the forest falling off them, inside the Alpine deer area. Other users — cattle, riders, walkers — are part of the country.",
    rule: "Stalking only, inside the published deer area, on the Alpine dates. Confirm you are not in a reference area or an alpine resort.",
  },
  {
    slug: "baw-baw-east",
    name: "Baw Baw, east of Thomson Valley Road",
    land: "designated-deer-area",
    locality: "Baw Baw National Park, Victoria",
    summary:
      "The only part of Baw Baw National Park open to deer stalking. West of Thomson Valley Road is closed.",
    rule: "All game deer, stalking only, 15 February to 15 December. No dogs. No pest animals. The road is the boundary, not a suggestion.",
  },
  {
    slug: "lake-eildon-south-east",
    name: "Lake Eildon south-east sections",
    land: "designated-deer-area",
    locality: "South-east of Lake Eildon National Park, Victoria",
    summary:
      "Certain sections in the south-east of the park, and sambar only. The dates are not the Alpine dates.",
    rule: "Sambar, stalking, from the first Saturday after Easter until 30 November. No dogs. No other species. The rest of the park is not included.",
  },
  {
    slug: "mitchell-river-east-bank",
    name: "Mitchell River east bank",
    land: "designated-deer-area",
    locality: "East of the Mitchell River, south of Hortons and Calvi Tracks, Victoria",
    summary:
      "A small, precisely described zone in Mitchell River National Park. Sambar, stalking, and only on that side of the river and those tracks.",
    rule: "15 February to 15 December. No dogs. No pest animals. West of the river, or north of the tracks, is not this zone.",
  },
  {
    slug: "wombat-lerderderg-designated",
    name: "Wombat–Lerderderg designated areas",
    land: "designated-deer-area",
    locality: "Former state forest now inside Wombat–Lerderderg National Park, Victoria",
    summary:
      "After 5 October 2026, deer stalking continues only in designated areas of the new national park, not across the old state forest.",
    rule: "Stalking, 1 May until the start of the September school holidays. No dogs. No pest animals. Mount Buangor National Park, next door in the same reform, is closed.",
  },
  {
    slug: "pyrenees-designated",
    name: "Pyrenees designated areas",
    land: "designated-deer-area",
    locality: "Designated areas of Pyrenees National Park, Victoria",
    summary:
      "The other Central West exception. Former state forest inside the new park, open to deer stalking for part of the year only.",
    rule: "Same window as Wombat–Lerderderg: 1 May until the September school holidays, stalking, designated areas. The Pyrenees Regional Park and the conservation parks in the district are not included.",
  },
  {
    slug: "mount-cobbler",
    name: "Mount Cobbler",
    land: "designated-deer-area",
    locality: "Near Abbeyard, Alpine National Park, Victoria",
    summary:
      "Mount Cobbler is Alpine park country near the Wonnangatta, not the Cobberas wilderness. The names are close and the rules are not.",
    rule: "Treat it as inside the Alpine deer area only if the current map says so. The Cobberas and Indi wilderness zones were called out as off-limits when the eastern alps were added. Do not navigate by the similarity of the names.",
  },
  {
    slug: "alpine-national-park",
    name: "Alpine National Park",
    land: "park",
    locality: "North-east Victoria",
    summary:
      "The park that holds most of Victoria’s public-land deer stalking. Open only in the designated area, on the published dates, for deer, by stalking.",
    rule: "Not a pest-animal park. Not a duck park. Resorts inside the alps are closed to hunting even when the surrounding park is open.",
  },
  {
    slug: "avon-wilderness-park",
    name: "Avon Wilderness Park",
    land: "park",
    locality: "Avon wilderness, Gippsland, Victoria",
    summary:
      "The whole park is open to stalking for game deer on the Alpine dates, which is rarer than a partial zone. It is still a wilderness park, with the access that implies.",
    rule: "15 February to 15 December, hog deer only in April, no dogs, no pests. Wilderness zoning does not add animals; it adds difficulty.",
  },
  {
    slug: "baw-baw-national-park",
    name: "Baw Baw National Park",
    land: "park",
    locality: "East of the Latrobe valley, Victoria",
    summary:
      "Open only east of Thomson Valley Road. The rest of the park, including the plateau most visitors come for, is not a hunting area.",
    rule: "See the designated area. The park page exists so the closed majority is not forgotten.",
  },
  {
    slug: "lake-eildon-national-park",
    name: "Lake Eildon National Park",
    land: "park",
    locality: "Lake Eildon, Victoria",
    summary:
      "Sambar only, in certain south-eastern sections, on a shorter season than the Alps. The shoreline is not the hunting area.",
    rule: "First Saturday after Easter to 30 November. No dogs, no other species. Delatite Arm is a forest reserve with its own, narrower rule about shotguns in duck season — it is not this park.",
  },
  {
    slug: "mitchell-river-national-park",
    name: "Mitchell River National Park",
    land: "park",
    locality: "Mitchell River, East Gippsland, Victoria",
    summary:
      "A gorge park with one described deer zone on the east bank. The walking-track country and the hunting zone are not the same map.",
    rule: "Sambar, stalking, south of Hortons and Calvi Tracks and east of the river, 15 February to 15 December.",
  },
  {
    slug: "errinundra-national-park",
    name: "Errinundra National Park",
    land: "park",
    locality: "Errinundra plateau, East Gippsland, Victoria",
    summary:
      "Deer stalking commenced here on 15 February 2026 after Parliament passed the change in November 2025. The plateau’s reference areas stayed closed.",
    rule: "All game deer, stalking, 15 February to 15 December, excluding the Big River and Musket Creek reference areas. No dogs. No pest animals. No hunting within 100 metres of campgrounds and picnic areas.",
  },
  {
    slug: "snowy-river-national-park",
    name: "Snowy River National Park",
    land: "park",
    locality: "Snowy River, East Gippsland, Victoria",
    summary:
      "Open only east of the Snowy River, from the same 2026 change as Errinundra. The river itself, and everything west of it, is closed.",
    rule: "Stalking, 15 February to 15 December, east of the river, excluding the Gelantipy Plateau, Mountain Creek and Zig Zag Creek reference areas. Unloaded firearms may be possessed at McKillops Bridge camping area and at camps on the eastern side. They may not be used there.",
  },
  {
    slug: "tara-range-park",
    name: "Tara Range Park",
    land: "park",
    locality: "Tara Range, East Gippsland, Victoria",
    summary:
      "A smaller park where all game deer may be hunted by stalking across the park, on the Alpine dates.",
    rule: "15 February to 15 December. No dogs. No pest animals. Smaller does not mean informal — the same park rules apply.",
  },
  {
    slug: "wombat-lerderderg-national-park",
    name: "Wombat–Lerderderg National Park",
    land: "park",
    locality: "Wombat Forest and the Lerderderg, Victoria",
    summary:
      "Created on 5 October 2026 from the former Lerderderg State Park and a large part of Wombat State Forest. Most of the new park is closed to hunting.",
    rule: "Deer stalking only in designated areas, 1 May until the September school holidays. Old state-forest habits do not survive the new boundary.",
  },
  {
    slug: "pyrenees-national-park",
    name: "Pyrenees National Park",
    land: "park",
    locality: "Pyrenees, central-west Victoria",
    summary:
      "The new park that absorbed former Pyrenees State Forest. Hunting survives only as seasonal stalking in designated areas.",
    rule: "1 May until the start of the September school holidays. Stalking. Designated areas. The regional park and the conservation parks around it are closed.",
  },
  {
    slug: "cape-conran-coastal-park",
    name: "Cape Conran Coastal Park",
    land: "park",
    locality: "Cape Conran, East Gippsland, Victoria",
    summary:
      "Not a deer park. On Sydenham Inlet, game duck may be hunted in the open season, with dogs allowed to flush or retrieve ducks.",
    rule: "Duck, on Sydenham Inlet, in the duck season. Pest animals and other species must not be hunted. The rest of the park is not the inlet.",
  },
  {
    slug: "gippsland-unoccupied-crown-land",
    name: "Gippsland unoccupied Crown land",
    land: "crown-land",
    locality: "Gippsland, Victoria",
    summary:
      "Unreserved Crown land through Gippsland — river frontages and odd corners that are not a park, a reserve or a lease. There is no single gate.",
    rule: "Game in season, pest animals at other times, if the land is actually unoccupied Crown land. A riparian licence or a lease changes that. When the status is unclear, ask the local DEECA office.",
  },
  {
    slug: "north-east-unoccupied-crown-land",
    name: "North-east unoccupied Crown land",
    land: "crown-land",
    locality: "North-east Victoria",
    summary:
      "Scattered unreserved Crown land among the north-east forests and farms. Easy to mistake for state forest, and sometimes adjacent to land that is closed.",
    rule: "Same hunting position as state forest only while it stays unoccupied and unreserved. Catchments, leases and the deer-closed areas around towns override the category.",
  },
  {
    slug: "western-unoccupied-crown-land",
    name: "Western unoccupied Crown land",
    land: "crown-land",
    locality: "Western Victoria",
    summary:
      "Unreserved pieces west of the divide. After the Central West park declarations, a lot of country people remember as forest is now park and closed.",
    rule: "Check the 5 October 2026 boundaries before you treat anything near Mount Cole, the Wombat or the Pyrenees as Crown land. Mount Buangor National Park is closed.",
  },
  {
    slug: "northern-plains-unoccupied-crown-land",
    name: "Northern plains unoccupied Crown land",
    land: "crown-land",
    locality: "Northern Victorian plains",
    summary:
      "Smaller, drier pieces of unreserved Crown land on the plains. Often next to private paddocks, which is how people end up on the wrong side of a fence.",
    rule: "Unoccupied Crown land rules, plus the ordinary duty not to shoot onto private land or a road. If it is licensed as a road or riparian frontage, you may need the licensee’s permission to carry a firearm.",
  },
  {
    slug: "mallee-unoccupied-crown-land",
    name: "Mallee unoccupied Crown land",
    land: "crown-land",
    locality: "Mallee, north-west Victoria",
    summary:
      "Unreserved Crown land in the Mallee. This is also dingo country, which means a pest assumption about wild dogs can be unlawful.",
    rule: "Confirm both the tenure and the dingo protection area. Lake Albacutya Park is a park with its own pest and duck rules — it is not unoccupied Crown land.",
  },
  {
    slug: "south-west-unoccupied-crown-land",
    name: "South-west unoccupied Crown land",
    land: "crown-land",
    locality: "South-west Victoria",
    summary:
      "Unreserved Crown land west of the Otways and toward the South Australian border. Forest parks in this district are a named tenure, not leftovers.",
    rule: "Do not fold Cobboboonee Forest Park or a state game reserve into “Crown land” to make the rules simpler. Each tenure keeps its own notice.",
  },
];

export function areasForLand(land: LandSlug): Area[] {
  return areas.filter((area) => area.land === land);
}

export function getArea(land: string, slug: string): Area | undefined {
  return areas.find((area) => area.land === land && area.slug === slug);
}

export function areaVariant(area: Area): 1 | 2 | 3 | 4 {
  return variantForSlug(area.slug);
}
