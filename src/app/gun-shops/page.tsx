import type { Metadata } from "next";
import Link from "next/link";
import { Directory } from "@/components/Directory";
import { gunShopCards, gunShopFilterGroups } from "@/lib/gun-shops";

export const metadata: Metadata = {
  title: "Gun shops",
  description:
    "Search Australian gun shops, gunsmiths and stores with a gun counter by name, town, postcode and service. Every listing shows where its details came from.",
};

export default function GunShopsPage() {
  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">Directory</p>
          <h1>Gun shops</h1>
          <p className="lede">
            Dealers, gunsmiths and the counter that can transfer a firearm. Search by town, postcode or service. A
            listing is not a recommendation, and it is not a licence.
          </p>
          <p className="directory-cross">
            <Link href="/shooting-ranges">Shooting ranges</Link>
            {" · "}
            <Link href="/licensing">Licences</Link>
          </p>
        </div>
        <Directory
          cards={gunShopCards}
          groups={gunShopFilterGroups}
          singular="shop"
          plural="shops"
          listingType="Gun shop"
          searchPlaceholder="Town, postcode or service"
        />
      </div>
    </section>
  );
}
