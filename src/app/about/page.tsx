import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "What Hunting Australia is: an independent field guide, not a government site and not a permit.",
};

export default function AboutPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap prose">
        <div className="page-title">
          <p className="kicker">About</p>
          <h1>A field guide, not an authority</h1>
        </div>
        <p>
          Hunting Australia is an independent guide to the way hunting is organised in this country: the licences, the seasons, the species, the public land, and the cartridges people actually carry. It is written to be calm and specific, and to send you back to the agency that can tell you whether today is legal.
        </p>
        <p>
          It is not the Game Management Authority, Parks Victoria, NSW DPI, or any police firearms registry. Nothing on the site is a permit, a boundary or a season notice. Where a Victorian date is quoted, it is the date those agencies had published when the page was written, and it still has to be checked.
        </p>
        <p>
          Photographs of public land are illustrative. A picture of forest is the character of a tenure, not a portrait of the named place in the heading. Cartridge drawings share one scale so a small case looks small.
        </p>
        <p>
          <Link href="/areas">Start with the land</Link>
          {" · "}
          <Link href="/licensing">Or with the licence</Link>
        </p>
      </div>
    </section>
  );
}
