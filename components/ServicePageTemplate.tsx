"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ChevronDown, ArrowUpRight, ChevronRight, Home } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StitchFloatingActions from "@/components/StitchFloatingActions";
import SiteVisitForm from "@/components/SiteVisitForm";
import BrandButton from "@/components/BrandButton";
import { servicePagesData } from "@/data/servicePages";
import { BUSINESS_INFO } from "@/data/business";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

interface ServicePageTemplateProps {
  slug: string;
}

export default function ServicePageTemplate({ slug }: ServicePageTemplateProps) {
  const service = servicePagesData[slug];
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const serviceIndex =
    BUSINESS_INFO.serviceRoutes.findIndex((r) => r.href === `/${slug}`) + 1;
  const serviceNumber = String(serviceIndex).padStart(2, "0");

  const indiaWaHref = `${BUSINESS_INFO.indiaPhone.whatsappHref}?text=${encodeURIComponent(
    service.whatsappText
  )}`;
  const gulfWaHref = `${BUSINESS_INFO.gulfWhatsApp.whatsappHref}?text=${encodeURIComponent(
    service.whatsappText
  )}`;

  const otherServices = BUSINESS_INFO.serviceRoutes.filter(
    (item) => item.href !== `/${service.slug}`
  );

  // Stitch uses 4 ultra-clean offering cards in the main bento strip (5 for AI CCTV Alert)
  const topOfferings =
    service.slug === "ai-cctv-alert-thiruvananthapuram"
      ? service.offerings
      : service.offerings.slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full bg-white">
        {/* 1. Asymmetric Service Hero */}
        <section className="pt-28 md:pt-36 pb-14 md:pb-20 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            {/* Clean Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="mb-6 md:mb-8 flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[#525866]"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 hover:text-[#07549E] transition-colors"
              >
                <Home className="w-3.5 h-3.5 shrink-0" />
                <span>Home</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#868E9C] shrink-0" />
              <Link
                href="/#services"
                className="hover:text-[#07549E] transition-colors"
              >
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#868E9C] shrink-0" />
              <span
                aria-current="page"
                className="text-[#111315] font-semibold"
              >
                {service.serviceName}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeCurve }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#F5F7FA] border border-[#E3E7EE] text-[12px] font-medium text-[#525866] tabular-nums-clean">
                Service {serviceNumber} · Thiruvananthapuram
              </div>

              <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111315]">
                {service.heading}
              </h1>

              <div>
                <span
                  className={`inline-flex items-center px-3.5 py-1.5 rounded-full text-[13px] font-semibold tabular-nums-clean ${
                    service.pricing.confirmed
                      ? "bg-[#EAF2FF] text-[#07549E]"
                      : "bg-[#F5F7FA] text-[#525866]"
                  }`}
                >
                  {service.pricing.confirmed
                    ? `${service.pricing.headline} ${service.pricing.priceDisplay}`
                    : service.pricing.headline}
                </span>
              </div>

              <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#525866] max-w-[520px]">
                {service.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <BrandButton
                  href={BUSINESS_INFO.indiaPhone.telHref}
                  variant="primary"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Now (India)</span>
                </BrandButton>
                <BrandButton href={indiaWaHref} variant="whatsapp">
                  <FaWhatsapp className="w-4.5 h-4.5 shrink-0" />
                  <span>WhatsApp Us (India)</span>
                </BrandButton>
                <BrandButton href={gulfWaHref} variant="outline">
                  <FaWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Gulf WhatsApp Only</span>
                </BrandButton>
              </div>
            </motion.div>

            {/* Right Hero Photography Stage */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.08, ease: easeCurve }}
              className="lg:col-span-6"
            >
              <div className="relative aspect-[4/3] rounded-[24px] md:rounded-[28px] overflow-hidden bg-[#F5F7FA] shadow-[0_18px_50px_rgba(17,19,21,0.08)]">
                <Image
                  src={service.heroImage}
                  alt={service.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 590px"
                  className="object-cover"
                />
              </div>
            </motion.div>
            </div>
          </div>
        </section>

        {/* 2. What We Offer — 4 Clean Soft Cards */}
        <section className="py-12 md:py-20 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            <motion.div {...revealProps} className="mb-10 max-w-[620px]">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
                What We Offer
              </span>
              <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111315]">
                {service.offeringsSubheading.length <= 52
                  ? service.offeringsSubheading
                  : service.featuresHeading}
              </h2>
            </motion.div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 ${
                topOfferings.length === 5 ? "lg:grid-cols-3" : "lg:grid-cols-4"
              } gap-5`}
            >
              {topOfferings.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: easeCurve }}
                  className="bg-[#F5F7FA] rounded-[22px] p-6 md:p-7"
                >
                  <h3 className="text-[17px] font-semibold text-[#111315] tracking-[-0.015em] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-[#525866] leading-[1.6]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Supported Brands (or Key Capabilities) + Areas We Serve */}
        <section className="py-8 md:py-12 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.brands && service.brands.length > 0 ? (
              <motion.div
                {...revealProps}
                className="bg-[#F5F7FA] rounded-[24px] p-7 md:p-9 flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
                    Supported Brands
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-[#111315] mb-5">
                    Hardware partners we install
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {service.brands.map((brand) => (
                      <span
                        key={brand.name}
                        className="inline-flex items-center px-3.5 py-2 rounded-full bg-white text-[13px] font-semibold text-[#111315] border border-[#E3E7EE]"
                      >
                        {brand.name}
                      </span>
                    ))}
                  </div>
                  {service.slug === "cctv-installation-thiruvananthapuram" && (
                    <div className="mt-5 pt-4 border-t border-[#E3E7EE]">
                      <Link
                        href="/ai-cctv-alert-thiruvananthapuram"
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#07549E] hover:underline"
                      >
                        <span>Looking for smart mobile alerts? Explore AI CCTV Alert</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                {...revealProps}
                className="bg-[#F5F7FA] rounded-[24px] p-7 md:p-9 flex flex-col justify-between"
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
                    Key Highlights
                  </span>
                  <h2 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-[#111315] mb-3">
                    {service.features[0]?.title ?? "Tailored Installation"}
                  </h2>
                  <p className="text-[14px] leading-[1.65] text-[#525866]">
                    {service.features[0]?.description}
                  </p>
                    {service.features[1] && (
                    <p className="text-[13px] leading-[1.6] text-[#525866] mt-3">
                      {service.features[1].description}
                    </p>
                  )}
                  {service.slug === "ai-cctv-alert-thiruvananthapuram" && (
                    <div className="mt-5">
                      <Link
                        href="/cctv-installation-thiruvananthapuram"
                        className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#07549E] hover:underline"
                      >
                        <span>Explore CCTV Installation Services</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            <motion.div
              {...revealProps}
              className="bg-[#F5F7FA] rounded-[24px] p-7 md:p-9 flex flex-col justify-between"
            >
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
                  Areas We Serve
                </span>
                <h2 className="text-[22px] md:text-[26px] font-semibold tracking-[-0.02em] text-[#111315] mb-3">
                  Thiruvananthapuram coverage
                </h2>
                <p className="text-[14px] leading-[1.65] text-[#525866]">
                  Statue, Pulimood, Pattom, Kowdiar, Kazhakkoottam, Vattiyoorkavu, Manacaud, Thiruvananthapuram, and nearby areas within our service coverage region.
                </p>
              </div>
              <p className="text-[12px] font-medium text-[#525866] mt-5 tabular-nums-clean">
                15 Years Experience · 1000+ Customers · 5.0 Google Rating (98 Reviews)
              </p>
            </motion.div>
          </div>
        </section>

        {/* 4. Clean Hairline FAQ Accordion */}
        <section className="py-16 md:py-24 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            <motion.div {...revealProps} className="mb-8">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] text-[#111315]">
                Common questions
              </h2>
            </motion.div>

            <div className="border-t border-[#E3E7EE]">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={faq.question}
                    className="border-b border-[#E3E7EE]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 md:py-6 flex items-center justify-between gap-4 text-left group cursor-pointer"
                    >
                      <span className="text-[15px] md:text-[16px] font-semibold text-[#111315] group-hover:text-[#07549E] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4.5 h-4.5 text-[#525866] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#07549E]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: easeCurve }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-[14px] md:text-[15px] leading-[1.65] text-[#525866] max-w-[780px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Embedded Site Visit Form Panel */}
        <section className="py-8 md:py-16 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            <motion.div
              {...revealProps}
              className="bg-[#F5F7FA] rounded-[28px] p-6 sm:p-10 md:p-12"
            >
              <div className="max-w-[760px]">
                <h2 className="text-[26px] sm:text-[34px] font-semibold tracking-[-0.025em] text-[#111315]">
                  Request a {service.serviceName} Quotation
                </h2>
                <div className="mt-2 text-[14px] text-[#525866] mb-7 space-y-1">
                  <p className="font-semibold text-[#07549E]">
                    FREE Site Visit &amp; Quotation · Call / WhatsApp: 97471 68484
                  </p>
                  <p>
                    Working Hours: {BUSINESS_INFO.workingHours} · Pulimood, Thiruvananthapuram
                  </p>
                </div>

                <SiteVisitForm
                  defaultService={service.serviceName}
                  showServiceSelect={false}
                  compact
                  submitLabel="Book Free Site Visit"
                  messagePlaceholder={`Property type, location, and ${service.serviceName} requirements`}
                  rightMeta={BUSINESS_INFO.indiaPhone.display}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 6. Minimal Links to Other Services */}
        <section className="pt-8 pb-20 md:pb-24 px-5 md:px-8">
          <div className="max-w-[1440px] mx-auto">
            <h3 className="text-[14px] font-semibold text-[#525866] mb-4">
              Explore other services
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {otherServices.map((other) => (
                <Link
                  key={other.href}
                  href={other.href}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F5F7FA] hover:bg-[#EAF2FF] hover:text-[#07549E] text-[13px] font-medium text-[#111315] transition-colors"
                >
                  <span>{other.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#525866]" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StitchFloatingActions />
    </>
  );
}
