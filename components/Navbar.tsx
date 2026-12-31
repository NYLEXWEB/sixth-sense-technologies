"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BUSINESS_INFO } from "@/data/business";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openedByClick, setOpenedByClick] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServicesHover = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsServicesOpen(true);
  };

  const closeServicesHover = () => {
    if (openedByClick) return;
    closeTimerRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 160);
  };

  const handleServicesClick = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (isServicesOpen && openedByClick) {
      setIsServicesOpen(false);
      setOpenedByClick(false);
    } else {
      setIsServicesOpen(true);
      setOpenedByClick(true);
    }
  };

  const closeServices = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsServicesOpen(false);
    setOpenedByClick(false);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const isServiceRoute = BUSINESS_INFO.serviceRoutes.some(
    (route) => route.href === pathname
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
        setOpenedByClick(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsServicesOpen(false);
        setOpenedByClick(false);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="fixed top-4 md:top-5 left-0 right-0 z-50 flex justify-center px-4 md:px-6 pointer-events-none">
        <nav
          className={`pointer-events-auto w-full max-w-[1220px] rounded-full px-3.5 md:px-5 py-2 md:py-2.5 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? "glass-capsule bg-white/95"
              : "glass-capsule"
          }`}
        >
          {/* Official Full Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 pl-1.5"
            aria-label="Sixth Sense Technologies Home"
          >
            <Image
              src="/stitch/logo-full.png"
              alt="Sixth Sense Technologies"
              width={180}
              height={52}
              priority
              className="h-8 md:h-[38px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Center Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openServicesHover}
              onMouseLeave={closeServicesHover}
            >
              <button
                type="button"
                onClick={handleServicesClick}
                aria-expanded={isServicesOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  isServiceRoute
                    ? "bg-[#EAF2FF] text-[#07549E]"
                    : "text-[#111315] hover:bg-[#F5F7FA]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isServicesOpen ? "rotate-180 text-[#07549E]" : "text-[#525866]"
                  }`}
                />
              </button>

              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    role="menu"
                    className="absolute left-0 top-full pt-3 w-[340px] z-50"
                  >
                    <div className="bg-white/95 backdrop-blur-xl border border-[#E3E7EE] rounded-[22px] shadow-[0_20px_50px_rgba(17,19,21,0.12)] p-2">
                      <div className="px-3 py-2 flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#868E9C]">
                          Seven Services
                        </span>
                        <Link
                          href="/#services"
                          onClick={closeServices}
                          className="text-[11px] font-semibold text-[#07549E] hover:underline"
                        >
                          All Services
                        </Link>
                      </div>
                      <div className="space-y-0.5">
                        {BUSINESS_INFO.serviceRoutes.map((service) => {
                          const isCurrent = pathname === service.href;
                          return (
                            <Link
                              key={service.href}
                              href={service.href}
                              role="menuitem"
                              onClick={closeServices}
                              className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-2xl transition-colors group ${
                                isCurrent
                                  ? "bg-[#EAF2FF] text-[#07549E]"
                                  : "hover:bg-[#F5F7FA] text-[#111315]"
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-[13px] font-semibold leading-tight truncate">
                                  {service.name}
                                </div>
                                <div className="text-[11px] text-[#525866] mt-0.5 truncate">
                                  {service.pricing}
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-[#868E9C] group-hover:text-[#07549E] transition-colors shrink-0" />
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/#process"
              className="px-3.5 py-2 rounded-full text-[13px] font-medium text-[#111315] hover:bg-[#F5F7FA] transition-colors"
            >
              Process
            </Link>
            <Link
              href="/#gallery"
              className="px-3.5 py-2 rounded-full text-[13px] font-medium text-[#111315] hover:bg-[#F5F7FA] transition-colors"
            >
              Gallery
            </Link>
            <Link
              href="/#countries"
              className="px-3.5 py-2 rounded-full text-[13px] font-medium text-[#111315] hover:bg-[#F5F7FA] transition-colors"
            >
              Global
            </Link>
            <Link
              href="/contact"
              className={`px-3.5 py-2 rounded-full text-[13px] font-medium transition-colors ${
                pathname === "/contact"
                  ? "bg-[#EAF2FF] text-[#07549E]"
                  : "text-[#111315] hover:bg-[#F5F7FA]"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Desktop Right Pills */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.indiaPhone.telHref}
              className="stitch-btn-secondary tabular-nums-clean inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#07549E]" />
              {BUSINESS_INFO.indiaPhone.display}
            </a>
            <Link
              href="/contact"
              className="stitch-btn-primary inline-flex items-center justify-center px-5 py-2 rounded-full text-[13px] font-semibold"
            >
              Free Site Visit
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.indiaPhone.telHref}
              className="stitch-btn-primary inline-flex items-center justify-center px-4 py-2 rounded-full text-[12px] font-semibold"
            >
              Call Now
            </a>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              className="w-9 h-9 rounded-full bg-[#F5F7FA] hover:bg-[#ECEFF4] flex items-center justify-center text-[#111315] transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-4 top-[76px] z-50 bg-white/98 backdrop-blur-xl border border-[#E3E7EE] rounded-[24px] p-5 shadow-[0_24px_60px_rgba(17,19,21,0.14)] md:hidden max-h-[calc(100vh-100px)] overflow-y-auto"
          >
            <div className="flex flex-col">
              <div className="border-b border-[#ECEFF4] pb-2">
                <button
                  type="button"
                  onClick={() => setIsMobileServicesOpen((prev) => !prev)}
                  className="flex items-center justify-between w-full py-2.5 text-[15px] font-semibold text-[#111315] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#525866] transition-transform duration-200 ${
                      isMobileServicesOpen ? "rotate-180 text-[#07549E]" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-1 pt-1 pb-2">
                        {BUSINESS_INFO.serviceRoutes.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] transition-colors ${
                              pathname === service.href
                                ? "bg-[#EAF2FF] text-[#07549E] font-semibold"
                                : "bg-[#F5F7FA] text-[#111315] font-medium"
                            }`}
                          >
                            <span>{service.name}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#07549E] shrink-0" />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/#process"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[15px] font-medium text-[#111315] border-b border-[#ECEFF4]"
              >
                Process
              </Link>
              <Link
                href="/#gallery"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[15px] font-medium text-[#111315] border-b border-[#ECEFF4]"
              >
                Gallery
              </Link>
              <Link
                href="/#countries"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[15px] font-medium text-[#111315] border-b border-[#ECEFF4]"
              >
                Global
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[15px] font-medium text-[#111315]"
              >
                Contact
              </Link>

              <div className="mt-4 pt-3 border-t border-[#ECEFF4] space-y-2">
                <a
                  href={BUSINESS_INFO.indiaPhone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="stitch-btn-secondary w-full inline-flex items-center justify-center py-2.5 rounded-full text-[13px] font-semibold"
                >
                  WhatsApp Us (India)
                </a>
                <a
                  href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center py-2.5 rounded-full bg-[#F5F7FA] text-[#111315] text-[12px] font-medium"
                >
                  Gulf / Saudi · WhatsApp Only
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
