import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "gate-automation-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function GateAutomationPage() {
  return <ServicePageWithSchema slug={slug} />;
}
