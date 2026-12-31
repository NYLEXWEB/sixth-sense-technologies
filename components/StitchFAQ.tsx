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

export default function StitchFAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Header */}
        <motion.div {...revealProps} className="lg:col-span-5 space-y-3">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E]">
            Support Desk
          </span>
          <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111315]">
            Frequently Asked Questions
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#525866] leading-[1.6] max-w-[380px]">
            Quick answers about Sixth Sense Technologies, Senixglobal regions, installation, and post-installation support.
          </p>
        </motion.div>

        {/* Right Clean Hairline Accordion */}
        <motion.div {...revealProps} className="lg:col-span-7 border-t border-[#E3E7EE]">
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
