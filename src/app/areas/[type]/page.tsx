import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { Photo } from "@/components/Photo";
import { areaVariant, areasForLand } from "@/lib/areas";
import { getLand, lands } from "@/lib/lands";
import { areaPhoto, landPhoto } from "@/lib/media";

type Params = { type: string };

export function generateStaticParams(): Params[] {
  return lands.map((land) => ({ type: land.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { type } = await params;
  const land = getLand(type);
  if (!land) return {};
  return { title: land.name, description: land.lede };
}

export default async function LandPage({ params }: { params: Promise<Params> }) {
  const { type } = await params;
  const land = getLand(type);
  if (!land) notFound();
  const places = areasForLand(land.slug);

  return (
    <>
      <Banner
        photo={landPhoto(land.slug)}
        alt={land.alt}
        eyebrow="Public land · Victoria"
        title={land.name}
        lede={land.lede}
        priority
      />
      <section className="section">
        <div className="wrap">
          <p className="illustrative">
            Illustrative imagery. This photograph shows the character of {land.name.toLowerCase()}. It is not a picture of a named place.
          </p>
          <div className="prose" style={{ marginTop: 22 }}>
            {land.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="group-label">Places</h2>
          <div className="card-grid">
            {places.map((area) => (
              <Link key={area.slug} href={`/areas/${land.slug}/${area.slug}`} className="card">
                <Photo
                  photo={areaPhoto(land.slug, areaVariant(area))}
                  alt={`Illustrative ${land.name.toLowerCase()} country, used for ${area.name}. Not a photograph of that place.`}
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
                <div>
                  <p className="meta">{area.locality}</p>
                  <h3>{area.name}</h3>
                  <p>{area.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
