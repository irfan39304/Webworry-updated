import Link from "next/link";
import { breadcrumbData } from "@/data/structured";
import { JsonLd } from "./JsonLd";

export type Crumb = { href: string; label: string };

/** The trail above a page title. The last item is the current page. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ href: "/", label: "Home" }, ...items];
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {trail.map((item, index) => (
            <li key={item.href}>
              {index === trail.length - 1 ? (
                <span aria-current="page">{item.label}</span>
              ) : (
                <Link href={item.href}>{item.label}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbData(trail)} />
    </>
  );
}
