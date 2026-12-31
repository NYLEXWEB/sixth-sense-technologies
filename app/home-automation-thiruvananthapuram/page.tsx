import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "home-automation-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function HomeAutomationPage() {
  return <ServicePageWithSchema slug={slug} />;
}
