"use client";

import { useState } from "react";
import Link from "next/link";
import { heroPhoto } from "@/lib/media";

const frames = [
  {
    index: 1 as const,
    label: "High country",
    alt: "Sunrise over layered Victorian ranges, with a snow gum on the right and open sky on the left.",
  },
  {
    index: 2 as const,
    label: "Wet forest",
    alt: "Misty mountain ash forest with tree ferns. An alternate homepage photograph.",
  },
  {
    index: 3 as const,
    label: "River morning",
    alt: "A still river at dawn, gum trees on the right bank and open water on the left. An alternate homepage photograph.",
  },
];

export function HomeHero() {
  const [active, setActive] = useState(0);
  const frame = frames[active];
  const photo = heroPhoto(frame.index);

  return (
    <section className="banner">
      <img
        key={frame.index}
        src={photo.src}
        srcSet={photo.srcSet}
        sizes="100vw"
        width={photo.width}
        height={photo.height}
        alt={frame.alt}
        className="banner-img"
        fetchPriority="high"
      />
      <div className="banner-scrim" aria-hidden="true" />
      <div className="wrap">
      <div className="banner-copy">
        <p className="eyebrow">Victorian high country · field guide</p>
        <h1>
          Public land, <em>plainly</em> told
        </h1>
        <p className="lede">
          Licences, seasons, species, public land and the cartridges people carry. A field guide for hunters who would rather read the rule than guess it.
        </p>
        <div className="actions">
          <Link className="btn btn-rust" href="/areas">
            Where to hunt
          </Link>
          <Link className="btn btn-ghost" href="/licensing">
            Licences and seasons
          </Link>
        </div>
        <div className="hero-switch" role="radiogroup" aria-label="Homepage photographs">
          {frames.map((item, index) => (
            <button
              key={item.index}
              type="button"
              role="radio"
              aria-checked={index === active}
              aria-label={item.label}
              onClick={() => setActive(index)}
            >
              <img src={heroPhoto(item.index).src.replace(".webp", "-sm.webp")} alt="" width={160} height={90} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
