import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cartridges, getCartridge } from "@/lib/cartridges";
import { cartridgeSrc } from "@/lib/media";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return cartridges.map((cartridge) => ({ slug: cartridge.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cartridge = getCartridge(slug);
  if (!cartridge) return {};
  return { title: cartridge.name, description: cartridge.note };
}

export default async function CartridgePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cartridge = getCartridge(slug);
  if (!cartridge) notFound();
  const ordered = [...cartridges].sort((a, b) => a.shadow - b.shadow);
  const index = ordered.findIndex((item) => item.slug === cartridge.slug);

  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">{cartridge.kind}</p>
          <h1>{cartridge.name}</h1>
          <p className="lede">{cartridge.note}</p>
        </div>
        <div className="cartridge-card">
          <img
            src={cartridgeSrc(cartridge.slug)}
            alt={`${cartridge.name}, drawn at the same 12 pixels per millimetre as the rest of the armory.`}
            width={1600}
            height={500}
          />
        </div>
        <p className="illustrative">
          Same 1600×500 canvas as every other cartridge in the rack, {index + 1} of {ordered.length} from shortest to longest.
          Nothing here is a load, a zero, or a legal minimum.
        </p>
        <p>
          <Link href="/armory">Back to the armory</Link>
          {" · "}
          <Link href="/journal/firearm-safety">Firearm safety</Link>
        </p>
      </div>
    </section>
  );
}
