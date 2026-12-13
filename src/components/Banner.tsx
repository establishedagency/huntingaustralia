import type { ReactNode } from "react";
import type { Photo as PhotoAsset } from "@/lib/media";
import { Photo } from "./Photo";

export function Banner({
  photo,
  alt,
  eyebrow,
  title,
  lede,
  children,
  priority = false,
}: {
  photo: PhotoAsset;
  alt: string;
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  children?: ReactNode;
  priority?: boolean;
}) {
  return (
    <section className="banner">
      <Photo photo={photo} alt={alt} sizes="100vw" className="banner-img" priority={priority} />
      <div className="banner-scrim" aria-hidden="true" />
      <div className="wrap">
      <div className="banner-copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
        {children}
      </div>
      </div>
    </section>
  );
}
