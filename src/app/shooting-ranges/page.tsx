import type { Metadata } from "next";
import Link from "next/link";
import { Directory } from "@/components/Directory";
import { shootingRangeCards, shootingRangeFilterGroups } from "@/lib/shooting-ranges";

export const metadata: Metadata = {
  title: "Shooting ranges",
  description:
    "Search Australian shooting ranges by name, suburb, postcode, discipline and who can attend. Example listings are placeholders until real ranges are added.",
};

export default function ShootingRangesPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Directory</p>
          <h1>Shooting ranges</h1>
          <p className="lede">
            Rifle, shotgun and pistol ranges, with the distance on the card and who is allowed on the mound. A public
            day and a members-only club are not the same visit. Confirm with the range before you travel.
          </p>
          <p className="directory-cross">
            <Link href="/gun-shops">Gun shops</Link>
            {" · "}
            <Link href="/licensing">Licences</Link>
          </p>
        </div>
        <Directory
          cards={shootingRangeCards}
          groups={shootingRangeFilterGroups}
          singular="range"
          plural="ranges"
          listingType="Shooting range"
          searchPlaceholder="Town, postcode or discipline"
        />
      </div>
    </section>
  );
}
