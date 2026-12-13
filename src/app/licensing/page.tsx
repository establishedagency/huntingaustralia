import type { Metadata } from "next";
import Link from "next/link";
import { Banner } from "@/components/Banner";
import { tilePhoto } from "@/lib/media";
import { states } from "@/lib/states";

export const metadata: Metadata = {
  title: "Licences and seasons",
  description:
    "How Australian hunting permissions actually split: firearms, game or written permission, and the right to be on the land.",
};

export default function LicensingPage() {
  return (
    <>
      <Banner
        photo={tilePhoto("licensing")}
        alt="A notebook, a folded topographic map, a compass and a pencil on weathered timber."
        eyebrow="Licences & seasons"
        title={<>Three permissions, <em>not one</em></>}
        lede="A firearms licence, a hunting permission, and the right to stand on that ground. Lose any one of them and the day is not lawful."
        priority
      />
      <section className="section">
        <div className="wrap split">
          <div className="prose">
            <aside className="notice">
              <p>
                This is a field guide, not the Game Management Authority and not a police force. Seasons and licence classes change. Use the authority named for the state.
              </p>
            </aside>
            <h2>There is no Australian hunting licence</h2>
            <p>
              Each state and territory runs its own system. Victoria is the one with a public game licence for deer, duck and stubble quail. New South Wales uses a written permission for declared public land. Queensland, Western Australia and the Territory mostly mean private land and the landholder. South Australia and Tasmania declare their own game rules.
            </p>
            <h2>The firearm is separate</h2>
            <p>
              A game licence or an R-licence does not authorise you to possess a firearm. That is a police licence, with categories, a genuine reason, and storage rules written by that police force. Read their current booklet. This site will not paraphrase the safe standard.
            </p>
            <h2>The land is separate again</h2>
            <p>
              Private land needs the landholder, every time. Public land needs the tenure to be one that is actually open, for that species, on that date. A Victorian game licence does not open a national park, a water catchment, or a New South Wales state forest.
            </p>
            <p>
              <Link href="/journal/licensing">Read the licensing note</Link>
              {" · "}
              <Link href="/journal/seasons-calendar">How to read a season</Link>
              {" · "}
              <Link href="/journal/firearm-safety">Firearm safety</Link>
            </p>
          </div>
          <aside className="side-card">
            <h2>By state</h2>
            <ul>
              {states.map((state) => (
                <li key={state.code}>
                  <Link href={`/states/${state.code}`}>
                    {state.name}
                    <span style={{ display: "block", color: "var(--saddle)", fontSize: 14 }}>{state.authority}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
