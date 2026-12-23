import type { ImgHTMLAttributes } from "react";
import { images, type ImageName } from "@/data/images";

type Props = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height"
> & {
  name: ImageName;
  alt: string;
  /** Load straight away. Use for the main image at the top of a page. */
  priority?: boolean;
};

/** The addresses for an image, with a smaller version for phones where there is one. */
export function imageSources(name: ImageName, sizes: string) {
  const { width, small } = images[name];
  const src = `/images/${name}.webp`;
  if (!small) return { src };
  return {
    src,
    sizes,
    srcSet: `/images/${name}-sm.webp ${small}w, ${src} ${width}w`,
  };
}

/** Pre-sized WebP image with its dimensions, a smaller version for phones, and lazy loading. */
export function Picture({
  name,
  alt,
  priority,
  sizes = name.endsWith("-phone") ? "200px" : "100vw",
  ...rest
}: Props) {
  const { width, height } = images[name];
  return (
    <img
      {...rest}
      {...imageSources(name, sizes)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
