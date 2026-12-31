import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "it-infrastructure-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function ITInfrastructurePage() {
  return <ServicePageWithSchema slug={slug} />;
}
