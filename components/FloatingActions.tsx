"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, X, ArrowUp } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "@/data/business";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export default function FloatingActions() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = document.getElementById("home");
    const contactEl = document.getElementById("contact");
    const faqEl = document.getElementById("faq");
    const backToTopTrigger = contactEl ?? faqEl;

    const updateVisibility = () => {
      if (!heroEl) {
        setIsVisible(true);
        setShowBackToTop(window.scrollY > 520);
        return;
      }

      const heroRect = heroEl.getBoundingClientRect();
      const show = heroRect.bottom <= 160;
      setIsVisible(show);
      if (!show) setMenuOpen(false);

      if (backToTopTrigger) {
        const triggerRect = backToTopTrigger.getBoundingClientRect();
        setShowBackToTop(triggerRect.top <= window.innerHeight * 0.85);
      } else {
        setShowBackToTop(window.scrollY > window.innerHeight * 2);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 16, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.92 }}
          transition={{ duration: 0.22, ease: easeCurve }}
          className="fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 flex flex-col items-end gap-3"
        >
          {/* Clean WhatsApp Region Chooser Popover */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.96 }}
                transition={{ duration: 0.18, ease: easeCurve }}
                className="w-[272px] sm:w-[290px] bg-white/98 backdrop-blur-xl border border-[#E3E7EE] rounded-[22px] shadow-[0_18px_48px_rgba(17,19,21,0.16)] p-2.5 space-y-1.5"
              >
                <div className="flex items-center justify-between px-2.5 pt-1 pb-1.5 border-b border-[#ECEFF4]">
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#111315]">
                    <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
                    <span>Chat on WhatsApp</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close WhatsApp options"
                    className="w-6 h-6 rounded-full hover:bg-[#F5F7FA] flex items-center justify-center text-[#525866] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <a
                  href={BUSINESS_INFO.indiaPhone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-[14px] hover:bg-[#F5F7FA] transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#25D366]/12 text-[#1ea952] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#111315] leading-tight">
                      India · Call / WhatsApp
                    </div>
                    <div className="text-[12px] text-[#525866] tabular-nums-clean mt-0.5">
                      {BUSINESS_INFO.indiaPhone.display}
                    </div>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 p-2.5 rounded-[14px] hover:bg-[#F5F7FA] transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-[#25D366]/12 text-[#1ea952] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[#111315] leading-tight">
                      Gulf / Saudi · WhatsApp Only
                    </div>
                    <div className="text-[12px] text-[#525866] tabular-nums-clean mt-0.5">
                      {BUSINESS_INFO.gulfWhatsApp.display}
                    </div>
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Vertically aligned action buttons */}
          <div className="flex flex-col items-center gap-3">
            {/* Back-to-Top Arrow (appears at Contact/FAQ section) */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll back to top"
                  title="Back to top"
                  initial={{ opacity: 0, y: 12, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.85 }}
                  transition={{ duration: 0.22, ease: easeCurve }}
                  className="group w-11 h-11 md:w-12 md:h-12 rounded-full bg-white border border-[#DCE2EC] text-[#07549E] hover:bg-[#07549E] hover:border-[#07549E] hover:text-white flex items-center justify-center shadow-[0_8px_22px_rgba(17,19,21,0.12)] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <ArrowUp className="w-4.5 h-4.5 md:w-5 md:h-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Official WhatsApp Icon Floating Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Chat on WhatsApp"
              aria-expanded={menuOpen}
              className="w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(37,211,102,0.38)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <FaWhatsapp className="w-7 h-7 md:w-7.5 md:h-7.5" />
            </button>

            {/* Call Floating Button (India only) */}
            <a
              href={BUSINESS_INFO.indiaPhone.telHref}
              aria-label={`Call India ${BUSINESS_INFO.indiaPhone.display}`}
              className="w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#07549E] hover:bg-[#054482] text-white flex items-center justify-center shadow-[0_8px_24px_rgba(7,84,158,0.34)] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Phone className="w-5.5 h-5.5 md:w-6 md:h-6" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
