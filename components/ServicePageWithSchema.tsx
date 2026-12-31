import ServicePageTemplate from "@/components/ServicePageTemplate";
import { getServiceSchemaGraph } from "@/data/serviceSeo";

interface ServicePageWithSchemaProps {
  slug: string;
}

export default function ServicePageWithSchema({ slug }: ServicePageWithSchemaProps) {
  const schemaGraph = getServiceSchemaGraph(slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaGraph).replace(/</g, "\\u003c"),
        }}
      />
      <ServicePageTemplate slug={slug} />
    </>
  );
}
