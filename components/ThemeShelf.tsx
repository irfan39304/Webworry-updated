import Image from "next/image";
import Link from "next/link";
import { designs, getDesign } from "@/lib/designs";

/**
 * Hero picture: a slow-moving shelf of real WebWorry themes. Each one opens its live preview.
 * The pictures are screenshots of /designs/<slug>. Retake public/images/theme-shelf/<slug>.webp if a theme's look changes.
 */
const order = ["shoply", "pulse-fitness", "carewell", "savor", "studio-nine", "haven-realty", "greenleaf", "luxe-cuts", "launchpad", "fixit-pro", "lens-and-light", "brightside"];
const shelf = order.map((slug) => getDesign(slug)).filter((d): d is (typeof designs)[number] => !!d);

export default function ThemeShelf() {
  return (
    <div className="shelf">
      <label className="shelf-stop">
        <input type="checkbox" /> <span>Stop the moving pictures</span>
      </label>
      <div className="shelf-track">
        {[0, 1].map((copy) => (
          <ul className="shelf-set" key={copy} aria-hidden={copy === 1 || undefined} aria-label={copy ? undefined : "Sample website themes"}>
            {shelf.map((ds, i) => (
              <li key={ds.slug}>
                <Link href={`/designs/${ds.slug}`} prefetch={false} tabIndex={copy ? -1 : undefined}>
                  <Image
                    src={`/images/theme-shelf/${ds.slug}.webp`}
                    alt={copy ? "" : `${ds.name}, a ${ds.category.toLowerCase()} website theme`}
                    width={720}
                    height={1080}
                    sizes="(max-width: 700px) 46vw, 320px"
                    loading={!copy && i < 5 ? "eager" : "lazy"}
                  />
                  <span className="shelf-label">{ds.category}</span>
                </Link>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
