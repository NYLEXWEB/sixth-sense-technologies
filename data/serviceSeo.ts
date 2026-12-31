import type { Metadata } from "next";
import { servicePagesData } from "@/data/servicePages";
import { BUSINESS_INFO } from "@/data/business";

const SITE_URL = "https://www.sensixglobal.com";

interface ServiceSeoConfig {
  title: string;
  description: string;
  priceRangeText?: string;
  startingPriceNumeric?: string;
}

export const SERVICE_SEO_MAP: Record<string, ServiceSeoConfig> = {
  "cctv-installation-thiruvananthapuram": {
    title: "CCTV Installation in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "CCTV installation in Thiruvananthapuram starting from ₹15,000 for a 4-camera package. Hikvision, CP Plus, Dahua, Honeywell & Bosch. Call or WhatsApp 97471 68484.",
    startingPriceNumeric: "15000",
  },
  "ai-cctv-alert-thiruvananthapuram": {
    title: "AI CCTV Alert in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "AI CCTV Alert in Thiruvananthapuram with smart detection, remote live viewing, night-time scheduling, and existing CCTV upgrades. Contact Us for Pricing & Quotation. Call 97471 68484.",
  },
  "gate-automation-thiruvananthapuram": {
    title: "Gate Automation in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "Gate automation in Thiruvananthapuram starting from ₹35,000. Automatic sliding and swing gate motors with remote operation and safety sensors. Call or WhatsApp 97471 68484.",
    startingPriceNumeric: "35000",
  },
  "smart-door-lock-thiruvananthapuram": {
    title: "Smart Door Lock in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "Smart Door Lock installation in Thiruvananthapuram starting from ₹4,500. Keyless fingerprint, PIN, and RFID card door locks for homes and offices. Call 97471 68484.",
    startingPriceNumeric: "4500",
  },
  "video-door-phone-thiruvananthapuram": {
    title: "Video Door Phone in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "Video Door Phone systems in Thiruvananthapuram with indoor monitors, two-way audio, and visitor screening for homes and offices. Contact Us for Pricing. Call 97471 68484.",
  },
  "home-automation-thiruvananthapuram": {
    title: "Home Automation in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "Home Automation in Thiruvananthapuram for smart lighting, switches, and compatible appliance control. Contact Us for Pricing. Call or WhatsApp 97471 68484.",
  },
  "access-control-biometrics-thiruvananthapuram": {
    title: "Access Control & Biometrics in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "Access Control & Biometrics in Thiruvananthapuram for fingerprint access, RFID/PIN entry, and attendance systems. Contact Us for Pricing. Call 97471 68484.",
  },
  "it-infrastructure-thiruvananthapuram": {
    title: "IT Infrastructure in Thiruvananthapuram | Sixth Sense Technologies",
    description:
      "IT Infrastructure in Thiruvananthapuram including CAT6/CAT7 cabling, fiber optic networking, network racks, and office support. Contact Us for Pricing. Call 97471 68484.",
  },
};

export function getServiceMetadata(slug: string): Metadata {
  const seo = SERVICE_SEO_MAP[slug];
  const service = servicePagesData[slug];
  const canonicalUrl = `${SITE_URL}/${slug}`;

  return {
    title: {
      absolute: seo.title,
    },
    description: seo.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonicalUrl,
      siteName: BUSINESS_INFO.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: service.heroImage,
          alt: service.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [service.heroImage],
    },
  };
}

export function getServiceSchemaGraph(slug: string) {
  const seo = SERVICE_SEO_MAP[slug];
  const service = servicePagesData[slug];
  const pageUrl = `${SITE_URL}/${slug}`;

  const serviceNode: Record<string, unknown> = {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.heading,
    serviceType: service.serviceName,
    description: seo.description,
    url: pageUrl,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#localbusiness`,
      name: BUSINESS_INFO.name,
      telephone: "+919747168484",
      url: SITE_URL,
    },
    areaServed: BUSINESS_INFO.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };

  if (seo.startingPriceNumeric) {
    serviceNode.offers = {
      "@type": "Offer",
      priceCurrency: "INR",
      price: seo.startingPriceNumeric,
      url: pageUrl,
      description: service.pricing.priceDisplay
        ? `${service.pricing.headline} ${service.pricing.priceDisplay}`
        : service.pricing.headline,
    };
  }

  const faqNode = {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbNode = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${SITE_URL}/#services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.serviceName,
        item: pageUrl,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [serviceNode, breadcrumbNode, faqNode],
  };
}
