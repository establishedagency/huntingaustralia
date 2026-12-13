import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { Photo } from "@/components/Photo";
import { animals, getAnimal } from "@/lib/animals";
import { getLand } from "@/lib/lands";
import { animalHabitatPhoto, animalHeroPhoto } from "@/lib/media";
import { getState } from "@/lib/states";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return animals.map((animal) => ({ slug: animal.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const animal = getAnimal(slug);
  if (!animal) return {};
  return {
    title: animal.name,
    description: animal.summary,
    openGraph: { images: [{ url: animalHeroPhoto(animal.slug).src, alt: animal.alt }] },
  };
}

export default async function AnimalPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const animal = getAnimal(slug);
  if (!animal) notFound();

  return (
    <>
      <Banner
        photo={animalHeroPhoto(animal.slug)}
        alt={animal.alt}
        eyebrow={animal.scientific}
        title={animal.name}
        lede={animal.summary}
        priority
      />
      <section className="section">
        <div className="wrap split">
          <article className="prose">
            <aside className="notice">
              <p>{animal.status}</p>
            </aside>
            {animal.field.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <h2>Habitat</h2>
            <p>
              These two photographs show the character of the country. They are not pictures of a named forest, reserve or block, and they are not a map.
            </p>
            <div className="habitat-grid">
              {([1, 2] as const).map((index) => (
                <figure key={index}>
                  <Photo
                    photo={animalHabitatPhoto(animal.slug, index)}
                    alt={animal.habitatAlt[index - 1]}
                    sizes="(max-width: 760px) 100vw, 40vw"
                  />
                  <figcaption>{animal.habitatAlt[index - 1]}</figcaption>
                </figure>
              ))}
            </div>
          </article>
          <aside className="stack">
            <div className="side-card">
              <h2>Where it is discussed</h2>
              <ul>
                {animal.states.map((code) => {
                  const state = getState(code);
                  if (!state) return null;
                  return (
                    <li key={code}>
                      <Link href={`/states/${code}`}>{state.name}</Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            {animal.lands.length > 0 ? (
              <div className="side-card">
                <h2>Public land, Victoria</h2>
                <ul>
                  {animal.lands.map((slug) => {
                    const land = getLand(slug);
                    if (!land) return null;
                    return (
                      <li key={slug}>
                        <Link href={`/areas/${slug}`}>{land.name}</Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}
