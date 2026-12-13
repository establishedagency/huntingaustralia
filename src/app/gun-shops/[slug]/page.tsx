import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClaimListingButton } from "@/components/ClaimListingButton";
import { phoneHref } from "@/lib/directory";
import {
  checkedDate,
  fullAddress,
  getGunShop,
  gunShopHref,
  gunShops,
  gunShopsInState,
} from "@/lib/gun-shops";
import { stateName } from "@/lib/states";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return gunShops.map((shop) => ({ slug: shop.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const shop = getGunShop(slug);
  if (!shop) return {};
  return {
    title: `${shop.name}, ${shop.suburb} ${shop.state}`,
    description: shop.summary,
  };
}

function mapHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default async function GunShopPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const shop = getGunShop(slug);
  if (!shop) notFound();

  const address = fullAddress(shop);
  const state = stateName(shop.state);
  const inState = gunShopsInState(shop.state).filter((other) => other.id !== shop.id);
  const sameTown = inState.filter((other) => other.suburb === shop.suburb);
  const nearby = [...sameTown, ...inState.filter((other) => other.suburb !== shop.suburb)].slice(0, 8);

  return (
    <section className="section" style={{ paddingTop: 36 }}>
      <div className="wrap">
        <div className="page-title">
          <p className="kicker">
            <Link href="/gun-shops">Gun shops</Link> · <Link href={`/states/${shop.state.toLowerCase()}`}>{state}</Link>
          </p>
          <h1>{shop.name}</h1>
          <p className="lede">{shop.summary}</p>
        </div>

        <div className="split">
          <article className="shop-detail">
            <dl className="listing-facts shop-facts">
              <div>
                <dt>Type</dt>
                <dd>{shop.kind}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>
                  {shop.address ? (
                    <>
                      {address}
                      <br />
                      <a href={mapHref(`${shop.name} ${address}`)} target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                      </a>
                    </>
                  ) : (
                    <>
                      {address}
                      <span className="listing-missing"> (street address not listed)</span>
                    </>
                  )}
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  {shop.phone ? (
                    <a href={phoneHref(shop.phone)}>{shop.phone}</a>
                  ) : (
                    <span className="listing-missing">Not listed</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>
                  {shop.website ? (
                    <a href={shop.website} target="_blank" rel="noopener noreferrer">
                      {shop.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                    </a>
                  ) : (
                    <span className="listing-missing">Not listed</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Hours</dt>
                <dd>{shop.hours || <span className="listing-missing">Not listed. Ring before you go.</span>}</dd>
              </div>
              {shop.services.length > 0 ? (
                <div>
                  <dt>Services</dt>
                  <dd>
                    <ul className="tag-list">
                      {shop.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
              {shop.otherServices ? (
                <div>
                  <dt>Also</dt>
                  <dd>{shop.otherServices.charAt(0).toUpperCase() + shop.otherServices.slice(1)}</dd>
                </div>
              ) : null}
            </dl>

            {shop.branches.length > 0 ? (
              <>
                <h2>Other stores</h2>
                <ul className="link-list shop-branches">
                  {shop.branches.map((branch) => (
                    <li key={`${branch.suburb}-${branch.address}`}>
                      <span>{fullAddress(branch)}</span>
                      {branch.phone ? (
                        <>
                          {" · "}
                          <a href={phoneHref(branch.phone)}>{branch.phone}</a>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <h2>Where this comes from</h2>
            <p>
              Checked on {checkedDate(shop.lastChecked)} against the sources below. Hours, stock and services change, so
              ring before you travel.
            </p>
            <ul className="link-list shop-sources">
              {shop.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer nofollow">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>

            <aside className="notice">
              <p>
                A listing is not a recommendation, and it is not a licence. Buying, selling or transferring a firearm runs
                through a licensed dealer and the {state} firearms registry.
              </p>
            </aside>
          </article>

          <aside className="stack">
            <div className="side-card">
              <h2>Your shop?</h2>
              <p>Claim this listing to correct the details or add what is missing.</p>
              <ClaimListingButton
                listingId={shop.id}
                listingName={shop.name}
                listingType="Gun shop"
                state={shop.state}
              />
            </div>
            {nearby.length > 0 ? (
              <div className="side-card">
                <h2>More in {shop.state}</h2>
                <ul>
                  {nearby.map((other) => (
                    <li key={other.id}>
                      <Link href={gunShopHref(other)}>
                        {other.name}
                        <span className="side-meta"> · {other.suburb}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="side-more">
                  <Link href={`/states/${shop.state.toLowerCase()}#gun-shops`}>All gun shops in {state}</Link>
                </p>
              </div>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}
