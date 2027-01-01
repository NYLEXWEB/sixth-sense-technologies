"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqList } from "@/data/faq";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="cv-auto py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Header: Kicker Left Aligned Inline with Centered 2-Line Heading */}
        <motion.div
          {...revealProps}
          className="mb-10 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
        >
          <div className="self-start md:justify-self-start">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
              <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
              Support Desk
            </span>
          </div>
          <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
            <span className="block text-[#111315]">Frequently Asked Questions.</span>
            <span className="block heading-gradient-animated">Clear Answers Before You Start.</span>
          </h2>
          <div className="hidden md:block" aria-hidden="true" />
        </motion.div>

        {/* Centered Clean Hairline Accordion */}
        <motion.div
          {...revealProps}
          className="max-w-[820px] mx-auto border-t border-[#E3E7EE]"
        >
          {faqList.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="border-b border-[#E3E7EE]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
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
                      <p className="pb-6 text-[14px] md:text-[15px] leading-[1.65] text-[#525866] max-w-[660px]">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
