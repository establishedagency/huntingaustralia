import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { animalGroups, animalsInGroup } from "@/lib/animals";
import { animalHeroPhoto } from "@/lib/media";

export const metadata: Metadata = {
  title: "Animals",
  description: "Sixteen species in the Australian hunting field guide: six deer, three game birds, and seven introduced animals.",
};

export default function AnimalsPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Species</p>
          <h1>Animals</h1>
          <p className="lede">
            Deer, game birds, and introduced animals. The legal category is on each page, because a photograph does not make an animal game.
          </p>
        </div>
        {animalGroups.map((group) => (
          <div key={group.id}>
            <h2 className="group-label">{group.label}</h2>
            <div className="card-grid">
              {animalsInGroup(group.id).map((animal) => (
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
          </div>
        ))}
      </div>
    </section>
  );
}
