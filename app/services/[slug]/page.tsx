import type { Metadata } from "next";
import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMetadata } from "@/data/metadata";
import { serviceBySlug, services } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () =>
  services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = serviceBySlug((await params).slug);
  return pageMetadata(
    `/services/${service.slug}`,
    service.seo.title,
    service.seo.description,
  );
}

export default async function ServicePage({ params }: Props) {
  return <ServiceDetail slug={(await params).slug} />;
}
