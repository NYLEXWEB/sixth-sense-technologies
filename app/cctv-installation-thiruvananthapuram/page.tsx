import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "cctv-installation-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function CCTVInstallationPage() {
  return <ServicePageWithSchema slug={slug} />;
}
