import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { animals } from "@/lib/animals";
import { gunShopHref, gunShopsInState } from "@/lib/gun-shops";
import { statePhoto } from "@/lib/media";
import { getState, states } from "@/lib/states";

type Params = { code: string };

export function generateStaticParams(): Params[] {
  return states.map((state) => ({ code: state.code }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { code } = await params;
  const state = getState(code);
  if (!state) return {};
  return { title: state.name, description: state.summary };
}

export default async function StatePage({ params }: { params: Promise<Params> }) {
  const { code } = await params;
  const state = getState(code);
  if (!state) notFound();
  const related = animals.filter((animal) => animal.states.includes(state.code));
  const shops = gunShopsInState(state.short);

  return (
    <>
      <Banner
        photo={statePhoto(state.code)}
        alt={state.alt}
        eyebrow={state.short}
        title={state.name}
        lede={state.summary}
        priority
      />
      <section className="section">
        <div className="wrap split">
          <article className="prose">
            <aside className="notice">
              <p>
                Authority: {state.authority}. This page is a pointer. The authority’s own notice is the rule.
              </p>
            </aside>
            {state.how.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              <a href={state.url}>{state.authority}</a>
            </p>
            <p>
              <Link href={`/news?state=${state.short}`}>News from {state.name}</Link>
            </p>
            {state.code === "vic" ? (
              <p>
                <Link href="/areas">Victorian public land, in five tenures</Link>
              </p>
            ) : null}
          </article>
          <aside className="side-card">
            <h2>Species in this guide</h2>
            <ul>
              {related.map((animal) => (
                <li key={animal.slug}>
                  <Link href={`/animals/${animal.slug}`}>{animal.name}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <section className="section state-shops" id="gun-shops">
        <div className="wrap">
          <div className="section-head">
            <h2>Gun shops in {state.short}</h2>
            <p>
              {shops.length > 0
                ? `${shops.length} dealers, gunsmiths and stores with a gun counter. Ring before you travel.`
                : "No shops are listed for this state yet."}
            </p>
          </div>
          {shops.length > 0 ? (
            <ul className="shop-index">
              {shops.map((shop) => (
                <li key={shop.id}>
                  <Link href={gunShopHref(shop)}>
                    <strong>{shop.name}</strong>
                    <span>
                      {shop.suburb} · {shop.kind}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="side-more">
            <Link href="/gun-shops">Search every gun shop by town or service</Link>
          </p>
        </div>
      </section>
    </>
  );
}
