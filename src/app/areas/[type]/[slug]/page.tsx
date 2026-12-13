import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { areaVariant, areas, getArea } from "@/lib/areas";
import { getLand } from "@/lib/lands";
import { areaPhoto } from "@/lib/media";

type Params = { type: string; slug: string };

export function generateStaticParams(): Params[] {
  return areas.map((area) => ({ type: area.land, slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { type, slug } = await params;
  const area = getArea(type, slug);
  if (!area) return {};
  return { title: area.name, description: area.summary };
}

export default async function AreaPage({ params }: { params: Promise<Params> }) {
  const { type, slug } = await params;
  const area = getArea(type, slug);
  const land = getLand(type);
  if (!area || !land) notFound();
  const variant = areaVariant(area);

  return (
    <>
      <Banner
        photo={areaPhoto(area.land, variant)}
        alt={`Illustrative ${land.name.toLowerCase()} country. Not a photograph of ${area.name}.`}
        eyebrow={land.name}
        title={area.name}
        lede={area.locality}
        priority
      />
      <section className="section">
        <div className="wrap prose">
          <p className="illustrative">
            Illustrative imagery. This photograph shows the character of {land.name.toLowerCase()}. It is not a picture of {area.name}.
          </p>
          <aside className="notice">
            <p>
              Confirm this place on the current Game Management Authority map before you travel. A page in a field guide is not a boundary.
            </p>
          </aside>
          <p>{area.summary}</p>
          <p>{area.rule}</p>
          <p>
            <Link href={`/areas/${land.slug}`}>All {land.name.toLowerCase()} places</Link>
            {" · "}
            <a href="https://www.gma.vic.gov.au/hunting/deer/where-to-hunt">GMA: where to hunt</a>
          </p>
        </div>
      </section>
    </>
  );
}
