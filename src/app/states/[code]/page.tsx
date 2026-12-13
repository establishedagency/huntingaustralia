import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Banner } from "@/components/Banner";
import { animals } from "@/lib/animals";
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
    </>
  );
}
