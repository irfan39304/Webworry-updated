import Image from "next/image";
import { photo, photoAlt } from "@/lib/photos";

/** Blog cover photo: public/images/blog/<slug>.webp, falling back to a general studio photo. */
export default function PostCover({ slug, className = "post-cover", priority }: { slug: string; className?: string; priority?: boolean }) {
  const key = photo(`blog/${slug}`) ? `blog/${slug}` : "site/story-design";
  const src = photo(key);
  return (
    <div className={`${className} is-photo`}>
      {src && (
        <Image src={src} alt={photoAlt(key)} fill priority={priority} sizes={className === "stage" ? "(max-width: 900px) 100vw, 560px" : "(max-width: 900px) 100vw, 380px"} />
      )}
    </div>
  );
}
