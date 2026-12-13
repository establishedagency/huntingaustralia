import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { Photo } from "@/components/Photo";
import { Signup } from "@/components/Signup";
import { animals } from "@/lib/animals";
import { lands } from "@/lib/lands";
import { animalHeroPhoto, blogPhoto, landPhoto, statePhoto, tilePhoto } from "@/lib/media";
import { posts } from "@/lib/posts";
import { states } from "@/lib/states";

const tiles = [
  {
    href: "/licensing",
    name: "licensing" as const,
    title: "Licences & seasons",
    text: "Which piece of paper does what, and why the date belongs to the place.",
    alt: "A notebook, a folded topographic map, a compass and a pencil on weathered timber.",
  },
  {
    href: "/animals",
    name: "animals" as const,
    title: "Animals",
    text: "Sixteen species, from sambar to wild dog, with the legal category kept in view.",
    alt: "A sambar stag standing in wet eucalypt forest.",
  },
  {
    href: "/armory",
    name: "armory" as const,
    title: "Armory",
    text: "Twenty-five cartridges and shells, drawn at one scale so size stays honest.",
    alt: "A scoped timber rifle on a canvas bedroll, with cartridges beside it.",
  },
  {
    href: "/areas",
    name: "areas" as const,
    title: "Areas",
    text: "State forest, reserves, parks, deer zones and unoccupied Crown land.",
    alt: "A person with a pack walking a track through tall eucalypt forest.",
  },
];

export default function HomePage() {
  const featured = animals.filter((animal) =>
    ["sambar-deer", "fallow-deer", "hog-deer", "game-ducks", "red-fox", "feral-pig"].includes(animal.slug),
  );

  return (
    <>
      <HomeHero />

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Start here</h2>
            <p>Four ways in. The rest of the guide hangs off these.</p>
          </div>
          <div className="tile-grid">
            {tiles.map((tile) => (
              <Link key={tile.href} href={tile.href} className="tile">
                <Photo photo={tilePhoto(tile.name)} alt={tile.alt} sizes="(max-width: 760px) 100vw, 25vw" />
                <div>
                  <h2>{tile.title}</h2>
                  <p>{tile.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section pattern-band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>Five kinds of public land</h2>
            <p>Victoria’s map, in the order the rules actually use. Other states do not share these names.</p>
          </div>
          <div className="land-grid">
            {lands.map((land) => (
              <Link key={land.slug} href={`/areas/${land.slug}`} className="land-card">
                <Photo photo={landPhoto(land.slug)} alt={land.alt} sizes="(max-width: 760px) 100vw, 20vw" />
                <div>
                  <h3>{land.name}</h3>
                  <p>{land.lede}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head">
            <h2>States</h2>
            <p>Eight systems. None of them is a footnote to the others.</p>
          </div>
          <div className="state-grid">
            {states.map((state) => (
              <Link key={state.code} href={`/states/${state.code}`} className="state-card">
                <Photo photo={statePhoto(state.code)} alt={state.alt} sizes="(max-width: 760px) 100vw, 25vw" />
                <div>
                  <p className="meta">{state.short}</p>
                  <h2>{state.name}</h2>
                  <p>{state.authority}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section band-olive">
        <div className="wrap">
          <div className="section-head">
            <h2>Animals</h2>
            <p>A sample of the sixteen. The index holds the rest, including the ones that are not game.</p>
          </div>
          <div className="card-grid">
            {featured.map((animal) => (
              <Link key={animal.slug} href={`/animals/${animal.slug}`} className="card">
                <Photo photo={animalHeroPhoto(animal.slug)} alt={animal.alt} sizes="(max-width: 760px) 100vw, 33vw" />
                <div>
                  <p className="meta">{animal.scientific}</p>
                  <h3>{animal.name}</h3>
                  <p>{animal.summary}</p>
                </div>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 22 }}>
            <Link className="btn btn-ghost" href="/animals">
              All sixteen species
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Journal</h2>
            <p>Five notes to read before a map. They point at the authority; they do not replace it.</p>
          </div>
          <div className="post-grid">
            {posts.map((post) => (
              <Link key={post.slug} href={`/journal/${post.slug}`} className="post-card">
                <Photo photo={blogPhoto(post.slug)} alt={post.alt} sizes="(max-width: 760px) 100vw, 33vw" />
                <div>
                  <p className="meta">{post.kicker}</p>
                  <h2>{post.title}</h2>
                  <p>{post.standfirst}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Signup />
    </>
  );
}
