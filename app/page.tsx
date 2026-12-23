import type { Metadata } from "next";
import { FaqSection } from "@/components/FaqSection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Plans } from "@/components/Plans";
import { Process } from "@/components/Process";
import { ServiceList } from "@/components/ServiceList";
import { Trades } from "@/components/Trades";
import { Why } from "@/components/Why";
import { WorkTabs } from "@/components/WorkTabs";
import { homeFaqs } from "@/data/faqs";
import { pageMetadata } from "@/data/metadata";
import { homeData } from "@/data/structured";
import { site } from "@/data/site";

const title = "Small Business Website Design from $100 | WebWorry";

export const metadata: Metadata = {
  ...pageMetadata("/", title, site.description),
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeData} />
      <Hero />
      <Trades />
      <WorkTabs />
      <ServiceList />
      <Why />
      <Process />
      <Plans />
      <FaqSection title="Questions people ask first" items={homeFaqs} />
    </>
  );
}
