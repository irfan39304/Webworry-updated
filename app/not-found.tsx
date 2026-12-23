import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      className="short"
      title="We can’t find that page"
      intro="The address may be old or mistyped. The home page has everything, or you can ask us below."
      actions={
        <>
          <Link className="btn" href="/">
            Go to the home page <Icon as={ArrowRight} className="go" />
          </Link>
          <Link className="btn ghost" href="/services">
            See our services
          </Link>
        </>
      }
    />
  );
}
