import type { Metadata } from "next";
import ServicePageWithSchema from "@/components/ServicePageWithSchema";
import { getServiceMetadata } from "@/data/serviceSeo";

const slug = "smart-door-lock-thiruvananthapuram";

export const metadata: Metadata = getServiceMetadata(slug);

export default function SmartDoorLockPage() {
  return <ServicePageWithSchema slug={slug} />;
}
