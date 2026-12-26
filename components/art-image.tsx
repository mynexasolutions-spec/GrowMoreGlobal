import { getImageProps, type StaticImageData } from "next/image";

/** Serves the square crop below 640px and the 3:2 image from 640px up. */
export function ArtImage({
  desktop,
  mobile,
  alt,
  sizes,
  eager = false,
  className = "",
}: {
  desktop: StaticImageData;
  mobile: StaticImageData;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}) {
  const common = {
    alt,
    sizes,
    loading: eager ? ("eager" as const) : ("lazy" as const),
    fetchPriority: eager ? ("high" as const) : undefined,
  };
  const { props: wide } = getImageProps({ ...common, src: desktop });
  const { props: square } = getImageProps({ ...common, src: mobile });

  return (
    <picture>
      <source
        media="(min-width: 640px)"
        srcSet={wide.srcSet}
        sizes={sizes}
        width={wide.width}
        height={wide.height}
      />
      <img {...square} alt={alt} className={`h-full w-full object-cover ${className}`} />
    </picture>
  );
}
