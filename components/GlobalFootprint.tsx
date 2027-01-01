"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Plus, Minus } from "lucide-react";
import { countriesData } from "@/data/countries";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const shortSummary: Record<string, string> = {
  IN: "Thiruvananthapuram hub · Security & automation",
  SA: "Enterprise software & industrial IT",
  OM: "Smart home, CCTV & fiber networking",
  AE: "Cloud, biometrics & intercoms",
  QA: "BMS panels, locks & IT support",
};

export default function GlobalFootprint() {
  const [expandedCode, setExpandedCode] = useState<string | null>(null);

  const activeCountry =
    countriesData.find((c) => c.code === expandedCode) ?? null;

  return (
    <section id="countries" className="cv-auto py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Clean Minimal Header */}
        <motion.div
          {...revealProps}
          className="mb-10 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
        >
          <div className="self-start md:justify-self-start">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
              <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
              Global Footprint
            </span>
          </div>
          <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
            <span className="block text-[#111315]">International Presence.</span>
            <span className="block heading-gradient-animated">Five Regions Under Senixglobal.</span>
          </h2>
          <div className="hidden md:block" aria-hidden="true" />
        </motion.div>

        {/* Minimal 5-Region Selector Cards */}
        <motion.div
          {...revealProps}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5"
        >
          {countriesData.map((country) => {
            const isPrimaryHub = country.code === "IN";
            const isSelected = expandedCode === country.code;

            return (
              <button
                key={country.code}
                type="button"
                aria-expanded={isSelected}
                onClick={() =>
                  setExpandedCode(isSelected ? null : country.code)
                }
                className={`group text-left rounded-[22px] p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[178px] border ${
                  isSelected
                    ? "bg-[#07549E] border-[#07549E] text-white shadow-[0_14px_34px_rgba(7,84,158,0.24)] -translate-y-0.5"
                    : "bg-[#F5F7FA] border-transparent hover:bg-white hover:border-[#E3E7EE] hover:shadow-[0_10px_26px_rgba(17,19,21,0.06)] text-[#111315]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`relative w-10 h-6.5 rounded-[5px] overflow-hidden border shrink-0 ${
                      isSelected ? "border-white/30" : "border-[#E3E7EE]"
                    }`}
                  >
                    <Image
                      src={`/flags/${country.code.toLowerCase()}.svg`}
                      alt={`${country.name} flag`}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>

                  <span
                    className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-white text-[#525866] group-hover:text-[#07549E]"
                    }`}
                  >
                    {isSelected ? (
                      <Minus className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </div>

                <div className="mt-5">
                  <div
                    className={`text-[17px] font-semibold tracking-[-0.015em] leading-tight ${
                      isSelected ? "text-white" : "text-[#111315]"
                    }`}
                  >
                    {country.name}
                  </div>
                  <div
                    className={`inline-flex items-center gap-1.5 text-[11px] font-medium mt-1.5 ${
                      isSelected ? "text-white/85" : "text-[#525866]"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isSelected
                          ? "bg-[#EBBC02]"
                          : isPrimaryHub
                          ? "bg-[#137333]"
                          : "bg-[#07549E]"
                      }`}
                    />
                    <span>{country.status}</span>
                  </div>
                  <p
                    className={`text-[12px] leading-[1.45] mt-2.5 ${
                      isSelected ? "text-white/80" : "text-[#525866]"
                    }`}
                  >
                    {shortSummary[country.code]}
                  </p>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Smooth Expandable Details Drawer ("More" Content) */}
        <AnimatePresence mode="wait">
          {activeCountry && (
            <motion.div
              key={activeCountry.code}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: easeCurve }}
              className="mt-4 rounded-[24px] bg-[#F5F7FA] border border-[#E3E7EE]/80 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-[700px]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-8 h-5 rounded-[4px] overflow-hidden border border-[#E3E7EE] shrink-0">
                    <Image
                      src={`/flags/${activeCountry.code.toLowerCase()}.svg`}
                      alt={`${activeCountry.name} flag`}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-[20px] font-semibold text-[#111315] tracking-[-0.015em]">
                    {activeCountry.name}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#EAF2FF] text-[#07549E] text-[11px] font-semibold">
                    {activeCountry.status}
                  </span>
                </div>
                <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#525866]">
                  {activeCountry.description}
                </p>
              </div>

              <div className="flex md:flex-col items-center md:items-end justify-between gap-3 shrink-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#07549E]">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  SENIXGLOBAL REGION
                </span>
                <button
                  type="button"
                  onClick={() => setExpandedCode(null)}
                  className="text-[12px] font-semibold text-[#525866] hover:text-[#111315] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
