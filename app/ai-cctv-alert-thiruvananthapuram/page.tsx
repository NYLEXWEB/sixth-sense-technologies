import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "ai-cctv-alert-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function AICCTVAlertPage() {
  return <ServicePageWithSchema slug={slug} />;
}
