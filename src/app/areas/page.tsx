import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { areasForLand } from "@/lib/areas";
import { lands } from "@/lib/lands";
import { landPhoto } from "@/lib/media";

export const metadata: Metadata = {
  title: "Areas",
  description:
    "Victorian public land for hunting, in five tenures: state forest, state game reserve, designated deer area, park and unoccupied Crown land.",
};

export default function AreasPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Victoria</p>
          <h1>Where to hunt</h1>
          <p className="lede">
            Five kinds of public land, named the way the Victorian map names them. Other states do not use this set. Start with the state if you are not in Victoria.
          </p>
        </div>
        <aside className="notice">
          <p>
            From 5 October 2026, new Central West parks replaced large areas of state forest. Mount Buangor National Park is closed to hunting. Deer stalking continues only in designated parts of Wombat–Lerderderg and Pyrenees national parks.
          </p>
        </aside>
        <div className="stack">
          {lands.map((land) => (
            <article key={land.slug} className="split">
              <Link href={`/areas/${land.slug}`} className="land-card">
                <Photo photo={landPhoto(land.slug)} alt={land.alt} sizes="(max-width: 760px) 100vw, 60vw" />
                <div>
                  <p className="meta">{areasForLand(land.slug).length} places</p>
                  <h2>{land.name}</h2>
                  <p>{land.lede}</p>
                </div>
              </Link>
              <div className="side-card">
                <h2>In this guide</h2>
                <ul>
                  {areasForLand(land.slug).map((area) => (
                    <li key={area.slug}>
                      <Link href={`/areas/${land.slug}/${area.slug}`}>{area.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
