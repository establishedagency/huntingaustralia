import type { Metadata } from "next";
import Link from "next/link";
import { cartridgeKinds, cartridgesByScale } from "@/lib/cartridges";
import { cartridgeSrc } from "@/lib/media";

export const metadata: Metadata = {
  title: "Armory",
  description:
    "Twenty-two rifle cartridges and three shotgun shells, drawn on one 1600 by 500 canvas at 12 pixels per millimetre.",
};

export default function ArmoryPage() {
  const ordered = cartridgesByScale();

  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Cartridges</p>
          <h1>Armory</h1>
          <p className="lede">
            Twenty-two centrefire and rimfire cartridges and three shotgun shells. Every drawing shares one canvas — 1600 by 500, at 12 pixels per millimetre — so a .22 Long Rifle is smaller than a .375 H&H because it is smaller.
          </p>
        </div>
        <div className="scale-note">
          <p style={{ margin: 0 }}>
            Shown small to large by the length of the drawing. This is not a loading manual, and it is not advice that a cartridge is lawful for an animal or a reserve. The state and the land decide that.
          </p>
        </div>
        {cartridgeKinds.map((kind) => (
          <div key={kind.id}>
            <h2 className="group-label">{kind.label}</h2>
            <div className="cartridge-list">
              {ordered
                .filter((cartridge) => cartridge.kind === kind.id)
                .map((cartridge) => (
                  <Link key={cartridge.slug} href={`/armory/${cartridge.slug}`} className="cartridge-card">
                    <img
                      src={cartridgeSrc(cartridge.slug)}
                      alt={`${cartridge.name}, illustrated to scale on a bone background.`}
                      width={1600}
                      height={500}
                    />
                    <div>
                      <div>
                        <h3>{cartridge.name}</h3>
                        <p>{cartridge.note}</p>
                      </div>
                      <span className="kind">{kind.label}</span>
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
