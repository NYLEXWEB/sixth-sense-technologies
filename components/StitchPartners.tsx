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

export default function StitchPartners() {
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
    <section id="partners" className="py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1220px] mx-auto">
        <motion.div
          {...revealProps}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-10"
        >
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-2">
              Technology Partners
            </span>
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111315]">
              Authorized Technology Partners
            </h2>
          </div>
          <p className="text-[14px] md:text-[15px] text-[#525866] max-w-[360px] leading-[1.55]">
            Hardware and enterprise software platforms supplied and configured across residential, commercial, and GCC installations.
          </p>
        </motion.div>

        {/* Pill Category Tabs */}
        <motion.div
          {...revealProps}
          className="flex flex-wrap items-center gap-2 mb-8"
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

        {/* Two-row opposite auto-scrolling marquee */}
        <div className="partner-marquee-wrap bg-[#F5F7FA] rounded-[28px] py-6 md:py-8 space-y-4 overflow-hidden relative">
          {/* Soft side fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#F5F7FA] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#F5F7FA] to-transparent z-10" />

          {/* Row 1: scrolls LEFT */}
          <div className="overflow-hidden">
            <div
              key={`${activeTab}-row1`}
              className="partner-marquee-left flex items-center gap-3.5 md:gap-4 w-max"
            >
              {row1.map((partner, idx) => (
                <div
                  key={`r1-${partner.logo}-${idx}`}
                  title={partner.name}
                  className="bg-white rounded-[16px] w-[144px] sm:w-[164px] h-[68px] md:h-[74px] px-4 py-3 flex items-center justify-center border border-[#E3E7EE]/80 hover:border-[#07549E]/35 transition-colors shrink-0"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="164px"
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
              className="partner-marquee-right flex items-center gap-3.5 md:gap-4 w-max"
            >
              {row2.map((partner, idx) => (
                <div
                  key={`r2-${partner.logo}-${idx}`}
                  title={partner.name}
                  className="bg-white rounded-[16px] w-[144px] sm:w-[164px] h-[68px] md:h-[74px] px-4 py-3 flex items-center justify-center border border-[#E3E7EE]/80 hover:border-[#07549E]/35 transition-colors shrink-0"
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} logo`}
                      fill
                      sizes="164px"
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
