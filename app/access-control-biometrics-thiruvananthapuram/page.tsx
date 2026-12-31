import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "access-control-biometrics-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function AccessControlBiometricsPage() {
  return <ServicePageWithSchema slug={slug} />;
}
