import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "video-door-phone-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function VideoDoorPhonePage() {
  return <ServicePageWithSchema slug={slug} />;
}
