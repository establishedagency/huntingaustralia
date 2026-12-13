import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { statePhoto } from "@/lib/media";
import { states } from "@/lib/states";

export const metadata: Metadata = {
  title: "States and territories",
  description: "How hunting is organised in each Australian state and territory, and which authority to read.",
};

export default function StatesPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Australia</p>
          <h1>States and territories</h1>
          <p className="lede">
            Eight systems. The photographs are the character of the country, not a hunting map.
          </p>
        </div>
        <div className="state-grid">
          {states.map((state) => (
            <Link key={state.code} href={`/states/${state.code}`} className="state-card">
              <Photo photo={statePhoto(state.code)} alt={state.alt} sizes="(max-width: 760px) 100vw, 25vw" />
              <div>
                <p className="meta">{state.short}</p>
                <h2>{state.name}</h2>
                <p>{state.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
