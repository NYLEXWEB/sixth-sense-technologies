"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, ArrowUp, X } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showWhatsAppMenu, setShowWhatsAppMenu] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!showWhatsAppMenu) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        desktopMenuRef.current?.contains(target) ||
        mobileMenuRef.current?.contains(target)
      ) {
        return;
      }
      setShowWhatsAppMenu(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowWhatsAppMenu(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [showWhatsAppMenu]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Desktop Floating Actions (Hidden on Mobile, shown on MD and up) */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex flex-col gap-3">
        {/* Scroll To Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-white border border-slate-200/70 text-text-dark flex items-center justify-center shadow-lg hover:bg-slate-50 hover:scale-105 transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5 text-slate-700" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Instagram Link */}
        <a
          href="https://www.instagram.com/sixthsensetechnologies/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          aria-label="Instagram Link"
        >
          <FaInstagram className="w-5.5 h-5.5" />
        </a>

        {/* WhatsApp Chooser */}
        <div ref={desktopMenuRef} className="relative">
          <AnimatePresence>
            {showWhatsAppMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="absolute bottom-0 right-16 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between px-2 pt-1 pb-1 border-b border-slate-100">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-dark font-mono">
                    Chat on WhatsApp
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowWhatsAppMenu(false)}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Close WhatsApp menu"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <a
                  href="https://wa.me/919747168484?text=Hi%2C%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20security%20system%20installation."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowWhatsAppMenu(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="phone-value block text-[13px]">India: +91 97471 68484</span>
                    <span className="font-contact block text-[10px] font-medium text-text-muted">Call / WhatsApp</span>
                  </div>
                </a>
                <a
                  href="https://wa.me/966510716234?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20your%20security%20and%20automation%20solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowWhatsAppMenu(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-contact block text-xs font-bold text-text-dark">Gulf / Saudi Arabia</span>
                    <span className="phone-value block text-[12px]">+966 51 071 6234</span>
                    <span className="font-contact block text-[10px] font-semibold text-[#15803d]">WhatsApp only</span>
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setShowWhatsAppMenu((prev) => !prev)}
            className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
            aria-label="Chat on WhatsApp"
            aria-expanded={showWhatsAppMenu}
          >
            <FaWhatsapp className="w-6 h-6" />
          </button>
        </div>

        {/* Call Link (India only) */}
        <a
          href="tel:+919747168484"
          className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
          aria-label="Call India +91 97471 68484"
        >
          <Phone className="w-5 h-5 fill-current" />
        </a>
      </div>

      {/* Mobile Sticky Bottom CTA (Shown ONLY on Mobile screens) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-4 py-3 flex gap-2">
        <a
          href="tel:+919747168484"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-[11px] font-bold transition-colors shadow-sm cursor-pointer"
        >
          <Phone className="w-4 h-4" />
          Call India
        </a>
        <a
          href="https://www.instagram.com/sixthsensetechnologies/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white text-[11px] font-bold transition-colors shadow-sm cursor-pointer"
        >
          <FaInstagram className="w-4 h-4" />
          Instagram
        </a>
        <div ref={mobileMenuRef} className="relative flex-1">
          <AnimatePresence>
            {showWhatsAppMenu && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="fixed bottom-20 left-4 right-4 bg-white border border-slate-200 rounded-2xl shadow-2xl p-3 space-y-2 z-50"
              >
                <div className="flex items-center justify-between px-2 pt-1 pb-1 border-b border-slate-100">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-text-dark font-mono">
                    Choose WhatsApp Number
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowWhatsAppMenu(false)}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
                    aria-label="Close WhatsApp menu"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <a
                  href="https://wa.me/919747168484?text=Hi%2C%20I%20would%20like%20to%20get%20a%20free%20quote%20for%20security%20system%20installation."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowWhatsAppMenu(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="phone-value block text-[13px]">India: +91 97471 68484</span>
                    <span className="font-contact block text-[10px] font-medium text-text-muted">Call / WhatsApp</span>
                  </div>
                </a>
                <a
                  href="https://wa.me/966510716234?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20your%20security%20and%20automation%20solutions."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowWhatsAppMenu(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-[#25D366]/10 text-[#25D366] flex items-center justify-center shrink-0">
                    <FaWhatsapp className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-contact block text-xs font-bold text-text-dark">Gulf / Saudi Arabia</span>
                    <span className="phone-value block text-[12px]">+966 51 071 6234</span>
                    <span className="font-contact block text-[10px] font-semibold text-[#15803d]">WhatsApp only</span>
                  </div>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setShowWhatsAppMenu((prev) => !prev)}
            className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba56] text-white text-[11px] font-bold transition-colors shadow-sm cursor-pointer"
            aria-expanded={showWhatsAppMenu}
          >
            <FaWhatsapp className="w-4.5 h-4.5" />
            WhatsApp
          </button>
        </div>
      </div>
    </>
  );
}
