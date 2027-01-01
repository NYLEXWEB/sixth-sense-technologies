"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { partnersData, Partner } from "@/data/partners";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const ALL_TAB = "All Brands";

function buildLoop(items: Partner[]): Partner[] {
  if (items.length === 0) return [];
  // Ensure one half fills wide desktop viewports before duplicating for seamless -50% loop
  const minHalfCount = 14;
  const half: Partner[] = [];
  while (half.length < minHalfCount) {
    half.push(...items);
  }
  return [...half, ...half];
}

export default function PartnersSection() {
  const [activeTab, setActiveTab] = useState<string>(ALL_TAB);

  const allUniquePartners = useMemo<Partner[]>(() => {
    const seen = new Set<string>();
    const list: Partner[] = [];
    for (const group of partnersData) {
      for (const partner of group.partners) {
        if (!seen.has(partner.logo)) {
          seen.add(partner.logo);
          list.push(partner);
        }
      }
    }
    return list;
  }, []);

  const visiblePartners = useMemo<Partner[]>(() => {
    if (activeTab === ALL_TAB) return allUniquePartners;
    return partnersData.find((cat) => cat.category === activeTab)?.partners ?? [];
  }, [activeTab, allUniquePartners]);

  const row1 = useMemo(
    () => buildLoop(visiblePartners.filter((_, idx) => idx % 2 === 0)),
    [visiblePartners]
  );
  const row2 = useMemo(
    () => buildLoop(visiblePartners.filter((_, idx) => idx % 2 === 1)),
    [visiblePartners]
  );

  const tabs = [ALL_TAB, ...partnersData.map((cat) => cat.category)];

  return (
    <section id="partners" className="cv-auto py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        <motion.div
          {...revealProps}
          className="mb-8 md:mb-10 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
        >
          <div className="self-start md:justify-self-start">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
              <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
              Technology Partners
            </span>
          </div>
          <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
            <span className="block text-[#111315]">Authorized Global Brands.</span>
            <span className="block heading-gradient-animated">Trusted Hardware &amp; Software.</span>
          </h2>
          <div className="hidden md:block" aria-hidden="true" />
        </motion.div>

        {/* Pill Category Tabs */}
        <motion.div
          {...revealProps}
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
          role="tablist"
          aria-label="Technology partner categories"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#07549E] text-white shadow-[0_4px_14px_rgba(7,84,158,0.22)]"
                    : "bg-[#F5F7FA] text-[#525866] hover:bg-[#ECEFF4] hover:text-[#111315]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </motion.div>

        {/* Two-row opposite auto-scrolling marquee — pure borderless logos on white */}
        <div className="partner-marquee-wrap py-4 md:py-6 space-y-8 md:space-y-10 overflow-hidden relative">
          {/* Soft white edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Row 1: scrolls LEFT */}
          <div className="overflow-hidden">
            <div
              key={`${activeTab}-row1`}
              className="partner-marquee-left flex items-center gap-10 sm:gap-12 md:gap-14 w-max"
            >
              {row1.map((partner, idx) => (
                <div
                  key={`r1-${partner.logo}-${idx}`}
                  title={partner.name}
                  className="w-[128px] sm:w-[150px] h-[48px] md:h-[54px] flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="150px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: scrolls RIGHT */}
          <div className="overflow-hidden">
            <div
              key={`${activeTab}-row2`}
              className="partner-marquee-right flex items-center gap-10 sm:gap-12 md:gap-14 w-max"
            >
              {row2.map((partner, idx) => (
                <div
                  key={`r2-${partner.logo}-${idx}`}
                  title={partner.name}
                  className="w-[128px] sm:w-[150px] h-[48px] md:h-[54px] flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="150px"
                      className="object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
