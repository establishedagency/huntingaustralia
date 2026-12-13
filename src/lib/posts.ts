export type Post = {
  slug: "licensing" | "public-land-access" | "seasons-calendar" | "deer-stalking" | "firearm-safety";
  title: string;
  kicker: string;
  alt: string;
  standfirst: string;
  paragraphs: string[];
};

export const posts: Post[] = [
  {
    slug: "licensing",
    title: "A licence is not permission to be there",
    kicker: "Licences",
    alt: "Header photograph for the licensing guide.",
    standfirst:
      "Most muddles start by treating one piece of paper as if it covered the animal, the firearm and the land.",
    paragraphs: [
      "In Victoria the game licence, issued through the Game Management Authority, covers game — deer, and ducks and stubble quail when those seasons are open. It does not licence the firearm. That sits with Victoria Police, in categories, with storage rules that are police rules. And it does not let you onto private land. The landholder does that, or nobody does.",
      "New South Wales splits the same idea differently. The firearms licence is still a police matter. Public-land hunting runs through a written permission, the R-licence, for declared land. A Victorian game licence does not become an R-licence at the border.",
      "Queensland, Western Australia and the Territory largely do not have a public game licence to apply for. If the hunting is lawful it is because of the land — a landholder, a lease, a specific program — not because a species is listed on this site.",
      "South Australia and Tasmania declare their own game arrangements. They are booklets and notices, not a footnote to Victoria.",
      "Before a trip, name the three things out loud: the firearms authority, the hunting authority, and the right to be on that piece of ground. If one of them is “I think so”, you are not ready.",
    ],
  },
  {
    slug: "public-land-access",
    title: "Five kinds of public land, and why the names matter",
    kicker: "Access",
    alt: "Header photograph for the public-land access guide.",
    standfirst:
      "Victoria’s public hunting map is a tenure map. The animal comes second.",
    paragraphs: [
      "State forest, and the Cobboboonee and Otway forest parks, are the broad public estate: game in season, pest animals with fewer seasonal limits, and a real chance that someone else is using the same track. Unoccupied Crown land sits beside that estate. It is not a brand name. It is whatever Crown land is left after parks, reserves, leases and licences are taken out.",
      "State game reserves are wetlands. Duck in the open season, quail on sixteen of them, hog deer on six, sambar on one. Foxes, hares and rabbits only during the duck season, with the duck shotgun. Pigs and goats are not part of the deal.",
      "Parks are closed unless a notice opens a piece of them. The open piece is usually deer, by stalking, between two dates, with dogs and pests excluded. Cape Conran’s inlet is duck, not deer. Lake Albacutya is the odd park that also names rabbits, foxes and cats. Alpine resorts are closed even when the park around them is not.",
      "On 5 October 2026 Victoria’s Central West reform turned a large area of state forest into national park. Hunting stopped in Mount Buangor National Park. It continues, narrowly, in designated parts of Wombat–Lerderderg and Pyrenees national parks. A map printed before that date will put you in the wrong tenure.",
      "Leased Crown land needs the lessee. Some licensed frontages need the licensee before you carry a firearm. “It looked like Crown land” is not a tenure.",
    ],
  },
  {
    slug: "seasons-calendar",
    title: "The date belongs to the place",
    kicker: "Seasons",
    alt: "Header photograph for the seasons guide.",
    standfirst:
      "A species does not have one season across Australia, or even across Victoria.",
    paragraphs: [
      "Sambar in state forest, sambar in the Alpine National Park, and sambar in the south-east of Lake Eildon are three different calendars. The Alps run stalking from 15 February to 15 December, with hog deer only in April. Lake Eildon’s sambar sections run from the first Saturday after Easter until 30 November. The new Central West park zones run from 1 May until the September school holidays.",
      "Duck and quail are notices, reissued. Reserves drop in and out. A date you remember from opening morning five years ago is a memory, not a regulation.",
      "Pest animals on state forest are less seasonal, and that fact gets misread. “I can hunt foxes all year” is not true on a state game reserve, and it is not true in a deer park. The land cancels the general rule.",
      "This site will not print a calendar and call it current. The Game Management Authority publishes Victoria’s. Other states publish their own, or they don’t, because they don’t run a season. Read the notice for the land you are going to, the week you are going.",
    ],
  },
  {
    slug: "deer-stalking",
    title: "Stalking is a boundary problem before it is a deer problem",
    kicker: "Deer",
    alt: "Header photograph for the deer-stalking notes.",
    standfirst:
      "On public land the skill is knowing where the permission stops.",
    paragraphs: [
      "Stalking, in the Victorian park rules, means hunting on foot without using a dog to find or move the deer. It is the only method in the Alpine park, the Avon, Baw Baw east of Thomson Valley Road, Errinundra, the east of the Snowy, Tara Range, the Eildon sections, the Mitchell zone, and the designated Central West areas.",
      "State forest can be different. Hounds are part of sambar hunting in some forests and prohibited in others, including the closures around Marysville, Merrijig and Jamieson. Stalking can remain lawful where hounds are not. The two notices have to be read separately.",
      "Other people are the condition of public land. Firearms stay unloaded within 100 metres of a designated camp or picnic area in the parks. Tracks, timber coupes, horse riders and firewood collectors are not listed because they are scenery. They are why you identify what is beyond the animal before you think about the animal.",
      "Wind, ridge and time of day are fieldcraft. They are not in the regulations, and they do not repair a wrong map. If the seasonal road is closed, the deer area is still there and you are not.",
    ],
  },
  {
    slug: "firearm-safety",
    title: "Four rules, and the booklet that outranks them",
    kicker: "Safety",
    alt: "Header photograph for the firearm-safety notes.",
    standfirst:
      "The safety rules are short. The storage and transport rules are not, and they belong to the police in your state.",
    paragraphs: [
      "Treat every firearm as loaded. Never let the muzzle cover anything you are not willing to destroy. Keep your finger outside the trigger guard until you are actually ready to shoot. Be sure of the target and of what is behind it. Those four are the field rules. They are not a course, and they are not a substitute for the safety test your state already required.",
      "On public land the fourth rule is the one that fails. A deer on a track, a duck low over a reserve that has a road on the far bank, a fox on a fenceline with a house in the timber — the backstop is the decision. If you cannot see it, there is no shot.",
      "Storage at home is prescribed: safes, ammunition separate, the standard written by police. Transport is prescribed too — unloaded, and secured in the way your state describes. This page will not paraphrase those standards. They change, and a paraphrase that is nearly right is how people get them wrong.",
      "Read the current firearms safety booklet for the state that issued the licence. Then read the hunting notice for the land, because a lawful firearm can still be unlawful in a closed park, a reference area, or within 100 metres of a camp.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
