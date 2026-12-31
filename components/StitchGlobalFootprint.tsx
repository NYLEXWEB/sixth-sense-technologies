"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Globe, MapPin } from "lucide-react";
import { countriesData } from "@/data/countries";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

export default function StitchGlobalFootprint() {
  return (
    <section id="countries" className="py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1220px] mx-auto">
        <motion.div
          {...revealProps}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2FF] text-[#07549E] text-[11px] font-semibold uppercase tracking-[0.06em] mb-3">
              <Globe className="w-3.5 h-3.5 shrink-0" />
              Global Footprint
            </span>
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111315]">
              Our International Presence
            </h2>
          </div>
          <p className="text-[14px] md:text-[15px] text-[#525866] max-w-[400px] leading-[1.6]">
            Senixglobal delivers enterprise grade technology installations and custom business systems across the Indian subcontinent and GCC region.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-5">
          {countriesData.map((country, idx) => {
            const isPrimaryHub = country.code === "IN";
            return (
              <motion.article
                key={country.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: easeCurve,
                }}
                className="stitch-card rounded-[24px] p-5 md:p-6 flex flex-col justify-between min-h-[270px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-5">
                    <div className="relative w-11 h-7 rounded-[6px] overflow-hidden border border-[#E3E7EE] bg-white shrink-0 shadow-xs">
                      <Image
                        src={`/flags/${country.code.toLowerCase()}.svg`}
                        alt={`${country.name} flag`}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold mb-3.5 ${
                      isPrimaryHub
                        ? "bg-[#EAF2FF] text-[#07549E]"
                        : "bg-white text-[#525866] border border-[#E3E7EE]"
                    }`}
                  >
                    {isPrimaryHub && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#137333] shrink-0" />
                    )}
                    {country.status}
                  </span>

                  <h3 className="text-[18px] font-semibold text-[#111315] tracking-[-0.015em] flex items-center gap-1.5 mb-2.5">
                    <MapPin className="w-4 h-4 text-[#07549E] shrink-0" />
                    <span>{country.name}</span>
                  </h3>

                  <p className="text-[13px] leading-[1.6] text-[#525866]">
                    {country.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#E3E7EE] flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[#07549E]">
                  <Globe className="w-3.5 h-3.5 shrink-0" />
                  <span>SENIXGLOBAL REGION</span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
