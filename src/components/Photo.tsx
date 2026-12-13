import type { Photo as PhotoAsset } from "@/lib/media";

export function Photo({
  photo,
  alt,
  sizes,
  className,
  priority = false,
}: {
  photo: PhotoAsset;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt}
      className={className}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
