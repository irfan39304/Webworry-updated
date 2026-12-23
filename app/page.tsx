import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";
import { ServiceCards } from "@/components/ServiceCards";
import { Trades } from "@/components/Trades";
import { Why } from "@/components/Why";
import { WorkTabs } from "@/components/WorkTabs";
import { homeFaqs } from "@/data/faqs";
import { pageMetadata } from "@/data/metadata";
import { site } from "@/data/site";

const title = "Webworry | Websites for small businesses and startups";

export const metadata: Metadata = {
  ...pageMetadata("/", title, site.description),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trades />
      <WorkTabs />
      <ServiceCards />
      <Why />
      <Process />
      <Plans />
      <FaqSection title="Questions people ask first" items={homeFaqs} />
    </>
  );
}
