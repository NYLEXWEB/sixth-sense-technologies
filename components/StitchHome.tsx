"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Star,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS_INFO } from "@/data/business";
import SiteVisitForm from "@/components/SiteVisitForm";
import StitchPartners from "@/components/StitchPartners";
import StitchGallery from "@/components/StitchGallery";
import StitchGoogleReviews from "@/components/StitchGoogleReviews";
import StitchGlobalFootprint from "@/components/StitchGlobalFootprint";
import StitchFAQ from "@/components/StitchFAQ";
import BrandButton from "@/components/BrandButton";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const processSteps = [
  {
    num: "01",
    title: "Free Site Visit",
    description:
      "Physical inspection of entry points, cabling routes, and power availability across Thiruvananthapuram.",
    image: "/stitch/process-01-site-visit.jpg",
    alt: "Field engineers conducting a site assessment at a Kerala residence",
    objectPosition: "object-[center_20%]",
  },
  {
    num: "02",
    title: "System Design",
    description:
      "Clear hardware selection and written quotation matched to your property layout and budget.",
    image: "/stitch/process-02-system-design.jpg",
    alt: "Architectural floor plan and dome CCTV camera layout planning",
    objectPosition: "object-center",
  },
  {
    num: "03",
    title: "Clean Installation",
    description:
      "Concealed conduit work, labeled racks, and thorough testing before handover.",
    image: "/stitch/process-03-installation.jpg",
    alt: "Technician neatly dressing CAT6 Ethernet cables inside a network rack",
    objectPosition: "object-center",
  },
  {
    num: "04",
    title: "Ongoing Support",
    description:
      "Responsive post-installation service and maintenance from our local engineering team.",
    image: "/stitch/process-04-support.jpg",
    alt: "Support engineer inspecting a ceiling dome CCTV camera in an office corridor",
    objectPosition: "object-[center_18%]",
  },
];

const heroTickerItems = [
  { label: "15 Years of Experience", accent: true },
  { label: "1000+ Customers", accent: true },
  { label: "5.0 Google Rating (98 Reviews)", star: true },
  { label: "CCTV Installation · From ₹15,000" },
  { label: "AI CCTV Alert" },
  { label: "Gate Automation · From ₹35,000" },
  { label: "Smart Door Lock · From ₹4,500" },
  { label: "Video Door Phone" },
  { label: "Home Automation" },
  { label: "Access Control & Biometrics" },
  { label: "IT Infrastructure" },
  { label: "FREE Site Visit & Quotation" },
  { label: "Thiruvananthapuram & GCC · Senixglobal" },
  { label: "Open 9:00 AM – 9:00 PM" },
];

const featuredService = {
  num: "01",
  title: "Gate Automation",
  eyebrow: "Featured System",
  price: "Starting from ₹35,000",
  summary:
    "Automatic sliding and swing gate motors engineered for residential villas and commercial compounds—with remote control, safety photocells, and access integration.",
  meta: "Sliding & Swing · CAME · Nice · FAAC · BFT · Somfy",
  image: "/stitch/gate-automation.png",
  alt: "Gate Automation in Thiruvananthapuram",
  href: "/gate-automation-thiruvananthapuram",
};

const indexServices = [
  {
    num: "02",
    title: "CCTV Installation",
    priceShort: "From ₹15,000",
    priceFull: "4-Camera Package Starting from ₹15,000",
    confirmed: true,
    summary:
      "Indoor and outdoor IP and analog surveillance with NVR/DVR recording, night vision, neat cabling, and remote mobile viewing.",
    meta: "Hikvision · CP Plus · Dahua · Honeywell · Bosch",
    image: "/stitch/cctv.png",
    alt: "CCTV Installation in Thiruvananthapuram",
    href: "/cctv-installation-thiruvananthapuram",
  },
  {
    num: "03",
    title: "Smart Door Lock",
    priceShort: "From ₹4,500",
    priceFull: "Smart Door Lock Starting from ₹4,500",
    confirmed: true,
    summary:
      "Keyless Smart Door Lock systems for homes, villas, and offices with model-matched fingerprint, PIN, and RFID card access.",
    meta: "Unlocking methods depend on selected model",
    image: "/stitch/smart-door-lock.png",
    alt: "Smart Door Lock in Thiruvananthapuram",
    href: "/smart-door-lock-thiruvananthapuram",
  },
  {
    num: "04",
    title: "Video Door Phone",
    priceShort: "Custom Quote",
    priceFull: "Contact Us for Pricing & Quotation",
    confirmed: false,
    summary:
      "Two-way audio-video visitor verification with indoor monitors and compatible door release integration for villas and apartments.",
    meta: "Hikvision · Dahua · CP Plus · Panasonic · Legrand",
    image: "/stitch/video-door-phone.png",
    alt: "Video Door Phone in Thiruvananthapuram",
    href: "/video-door-phone-thiruvananthapuram",
  },
  {
    num: "05",
    title: "Home Automation",
    priceShort: "Custom Quote",
    priceFull: "Contact Us for Pricing & Quotation",
    confirmed: false,
    summary:
      "Smart lighting, switches, and compatible electrical appliance automation tailored to new builds and existing interiors.",
    meta: "Residential & commercial spaces",
    image: "/stitch/home-automation.png",
    alt: "Home Automation in Thiruvananthapuram",
    href: "/home-automation-thiruvananthapuram",
  },
  {
    num: "06",
    title: "Access Control & Biometrics",
    priceShort: "Custom Quote",
    priceFull: "Contact Us for Pricing & Quotation",
    confirmed: false,
    summary:
      "Fingerprint access control, biometric attendance terminals, RFID/PIN entry, and door controllers for offices and institutions.",
    meta: "eSSL · ZKTeco · Matrix · Suprema · Hikvision",
    image: "/stitch/access-control.png",
    alt: "Access Control & Biometric Systems in Thiruvananthapuram",
    href: "/access-control-biometrics-thiruvananthapuram",
  },
  {
    num: "07",
    title: "IT Infrastructure",
    priceShort: "Custom Quote",
    priceFull: "Contact Us for Pricing & Quotation",
    confirmed: false,
    summary:
      "Structured CAT6/CAT7 cabling, fiber optic networking, network rack installation, server setup, and ongoing office maintenance.",
    meta: "Offices, campuses & commercial buildings",
    image: "/stitch/it-infrastructure.png",
    alt: "IT Infrastructure Solutions in Thiruvananthapuram",
    href: "/it-infrastructure-thiruvananthapuram",
  },
  {
    num: "08",
    title: "AI CCTV Alert",
    priceShort: "Contact Us for Pricing & Quotation",
    priceFull: "Contact Us for Pricing & Quotation",
    confirmed: false,
    summary:
      "Smart AI detection cameras with instant mobile alerts, remote live viewing, night-time scheduling, two-way talk on compatible cameras, and existing CCTV upgrade assessment.",
    meta: "FREE Site Visit & Quotation",
    image: "/images/smart-wifi-outdoor-security-camera-installation.png",
    alt: "AI CCTV Alert in Thiruvananthapuram",
    href: "/ai-cctv-alert-thiruvananthapuram",
  },
];

export default function StitchHome() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const activeService = indexServices[activeServiceIdx];

  return (
    <main className="flex-1 w-full bg-white">
      {/* 1. HERO SECTION — Fits cleanly in a single viewport screen on mobile & desktop */}
      <section
        id="home"
        className="relative w-full h-[100svh] min-h-[620px] lg:max-h-[900px] flex flex-col justify-between overflow-hidden bg-white"
      >
        {/* Full-bleed Hero Background Photography */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src="/stitch/hero-bg-v2.jpg"
            alt="Modern residence showcasing outdoor CCTV camera, automatic sliding gate, and Smart Door Lock entrance by Sixth Sense Technologies"
            fill
            priority
            sizes="100vw"
            className="hidden md:block object-cover object-center"
          />
          <Image
            src="/stitch/hero-bg-mobile.jpg"
            alt="Sixth Sense Technologies mobile hero background"
            fill
            priority
            sizes="100vw"
            className="md:hidden object-cover object-top"
          />
          {/* Whisper-light central veil so CCTV + gate (left) and Smart Door Lock (right) stay sharp */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "radial-gradient(ellipse 46% 52% at 50% 44%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.34) 68%, rgba(255,255,255,0.04) 100%)",
            }}
          />
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "radial-gradient(ellipse 80% 55% at 50% 56%, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.22) 70%, rgba(255,255,255,0) 100%)",
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-8 pt-24 md:pt-32 pb-8 md:pb-10 flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="max-w-[700px] text-center flex flex-col items-center"
          >
            {/* Editorial Architectural Eyebrow (no cliché pill badge) */}
            <div className="inline-flex items-center gap-2.5 sm:gap-3.5 mb-5 sm:mb-6 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#07549E] whitespace-nowrap">
              <span className="w-5 sm:w-8 h-[1.5px] bg-[#EBBC02] shrink-0" aria-hidden="true" />
              <span>
                Thiruvananthapuram &amp; GCC
                <span className="mx-1.5 sm:mx-2 text-[#868E9C] font-normal">/</span>
                <span className="text-[#111315]">Senixglobal</span>
              </span>
              <span className="w-5 sm:w-8 h-[1.5px] bg-[#EBBC02] shrink-0" aria-hidden="true" />
            </div>

            <h1 className="heading-gradient-animated text-[36px] leading-[1.08] sm:text-[52px] lg:text-[64px] lg:leading-[1.05] tracking-[-0.03em]">
              Smart security for modern spaces.
            </h1>

            <p className="mt-4 text-[15px] md:text-[17px] leading-[1.6] text-[#3B4252] max-w-[520px]">
              CCTV, gate automation, Smart Door Locks, and IT infrastructure—installed with 15 years of field precision.
            </p>

            {/* Signature 6S Brand Buttons */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <BrandButton href="#contact" variant="primary">
                <span>Book Free Site Visit</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </BrandButton>

              <BrandButton
                href={BUSINESS_INFO.indiaPhone.telHref}
                variant="outline"
              >
                <Phone className="w-4 h-4 text-[#07549E] shrink-0" />
                <span>Call Now</span>
              </BrandButton>

              <BrandButton
                href={BUSINESS_INFO.indiaPhone.whatsappHref}
                variant="whatsapp"
              >
                <FaWhatsapp className="w-4.5 h-4.5 shrink-0" />
                <span>WhatsApp Us</span>
              </BrandButton>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Single-Line Auto-Scrolling Bottom Ticker Ribbon */}
        <div className="hero-ticker-wrap relative z-10 w-full bg-[#0B1220]/95 backdrop-blur-md border-t border-white/10 py-3.5 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#0B1220] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#0B1220] to-transparent z-10" />

          <div className="hero-ticker-track flex items-center w-max whitespace-nowrap">
            {[...heroTickerItems, ...heroTickerItems].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="inline-flex items-center gap-6 px-3 text-[12px] md:text-[13px] tracking-[0.04em] tabular-nums-clean"
              >
                <span className="inline-flex items-center gap-2 font-medium text-white/95">
                  {item.star && (
                    <Star className="w-3.5 h-3.5 text-[#EBBC02] fill-[#EBBC02] shrink-0" />
                  )}
                  <span
                    className={
                      item.accent
                        ? "font-semibold text-white"
                        : "text-white/85"
                    }
                  >
                    {item.label}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#EBBC02] shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SEVEN ENGINEERED SYSTEMS — Editorial Featured Spotlight + Interactive Ledger */}
      <section id="services" className="py-16 md:py-24 px-5 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            {...revealProps}
            className="mb-10 md:mb-14 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
          >
            <div className="self-start md:justify-self-start">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
                <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
                Core Solutions
              </span>
            </div>
            <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
              <span className="block text-[#111315]">Eight Engineered Systems.</span>
              <span className="block heading-gradient-animated">Built for Every Space.</span>
            </h2>
            <div className="hidden md:block" aria-hidden="true" />
          </motion.div>

          {/* Subtle Premium Highlight: 01 Gate Automation */}
          <motion.div {...revealProps} className="mb-12 md:mb-16">
            <Link
              href={featuredService.href}
              className="group relative block overflow-hidden rounded-[22px] bg-[#0B1220] p-5 sm:p-7 lg:p-8 shadow-[0_24px_60px_rgba(11,18,32,0.16)]"
            >
              {/* Razor-thin gold top accent hairline */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#EBBC02] via-[#EBBC02]/60 to-transparent" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-6">
                  <div className="relative aspect-[16/9.5] overflow-hidden rounded-[14px] bg-white/5">
                    <Image
                      src={featuredService.image}
                      alt={featuredService.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 680px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-5 lg:pr-4">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
                      <span className="inline-flex items-center gap-2 text-[#EBBC02]">
                        <span className="w-5 h-[1.5px] bg-[#EBBC02]" aria-hidden="true" />
                        {featuredService.num} · {featuredService.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.025em] leading-[1.1] text-white">
                      {featuredService.title}
                    </h3>

                    <p className="text-[14.5px] md:text-[15.5px] leading-[1.65] text-slate-300 max-w-[520px]">
                      {featuredService.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.12em] text-slate-400">
                        {featuredService.meta}
                      </span>
                      <span className="block text-[18px] font-medium text-[#FCD34D] tabular-nums-clean mt-1">
                        {featuredService.price}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white group-hover:text-[#FCD34D] transition-colors shrink-0">
                      <span>Explore Service</span>
                      <ArrowUpRight className="w-4.5 h-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Editorial Hairline Ledger (02–07) + Pinned Visual Stage */}
          <motion.div
            {...revealProps}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Left: Clean Hairline Horizontal Index */}
            <div className="lg:col-span-6 border-t border-[#E3E7EE]">
              {indexServices.map((item, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div key={item.href} className="border-b border-[#E3E7EE]">
                    {/* Desktop row: hover switches right stage, click navigates */}
                    <Link
                      href={item.href}
                      onMouseEnter={() => setActiveServiceIdx(idx)}
                      onFocus={() => setActiveServiceIdx(idx)}
                      className="hidden lg:flex items-center justify-between gap-4 py-6 transition-all duration-200 group"
                      style={{ paddingLeft: isActive ? "12px" : "0px" }}
                    >
                      <div className="flex items-baseline gap-5 min-w-0">
                        <span
                          className={`text-[12px] font-semibold tabular-nums-clean shrink-0 transition-colors ${
                            isActive ? "text-[#07549E]" : "text-[#868E9C]"
                          }`}
                        >
                          {item.num}
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-[21px] xl:text-[23px] font-normal tracking-[-0.02em] truncate transition-colors ${
                              isActive
                                ? "text-[#07549E]"
                                : "text-[#111315] group-hover:text-[#07549E]"
                            }`}
                          >
                            {item.title}
                          </span>
                          <span className="block text-[12px] text-[#525866] mt-0.5 tabular-nums-clean">
                            {item.confirmed ? item.priceFull : item.priceShort}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isActive
                            ? "bg-[#07549E] text-white"
                            : "bg-transparent text-[#868E9C] group-hover:text-[#07549E]"
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </Link>

                    {/* Mobile / Tablet row: tap toggles inline preview or opens service */}
                    <div className="lg:hidden py-4">
                      <button
                        type="button"
                        onClick={() => setActiveServiceIdx(idx)}
                        aria-expanded={isActive}
                        className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span
                            className={`text-[12px] font-semibold tabular-nums-clean shrink-0 ${
                              isActive ? "text-[#07549E]" : "text-[#868E9C]"
                            }`}
                          >
                            {item.num}
                          </span>
                          <div className="min-w-0">
                            <span
                              className={`block text-[18px] font-medium tracking-[-0.015em] truncate ${
                                isActive ? "text-[#07549E]" : "text-[#111315]"
                              }`}
                            >
                              {item.title}
                            </span>
                            <span className="block text-[12px] text-[#525866] tabular-nums-clean">
                              {item.priceShort}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${
                            isActive
                              ? "bg-[#EAF2FF] text-[#07549E]"
                              : "bg-[#F5F7FA] text-[#525866]"
                          }`}
                        >
                          {isActive ? "Viewing" : "View"}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: easeCurve }}
                            className="overflow-hidden"
                          >
                            <div className="pt-4 space-y-3">
                              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-[#F5F7FA]">
                                <Image
                                  src={item.image}
                                  alt={item.alt}
                                  fill
                                  sizes="100vw"
                                  className="object-cover"
                                />
                              </div>
                              <p className="text-[13.5px] leading-[1.6] text-[#525866]">
                                {item.summary}
                              </p>
                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <span
                                  className={`text-[12.5px] font-semibold tabular-nums-clean ${
                                    item.confirmed ? "text-[#07549E]" : "text-[#525866]"
                                  }`}
                                >
                                  {item.priceFull}
                                </span>
                                <Link
                                  href={item.href}
                                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#07549E]"
                                >
                                  <span>Open Page</span>
                                  <ArrowUpRight className="w-4 h-4" />
                                </Link>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Pinned Live Architectural Stage (Desktop) */}
            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: easeCurve }}
                >
                  <Link href={activeService.href} className="group block">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#F5F7FA]">
                      <Image
                        src={activeService.image}
                        alt={activeService.alt}
                        fill
                        sizes="(max-width: 1440px) 50vw, 680px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E3E7EE] space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#868E9C]">
                          {activeService.num} / 07 · {activeService.meta}
                        </span>
                        <span
                          className={`text-[13px] font-semibold tabular-nums-clean shrink-0 ${
                            activeService.confirmed
                              ? "text-[#07549E]"
                              : "text-[#525866]"
                          }`}
                        >
                          {activeService.priceFull}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-6">
                        <p className="text-[14.5px] leading-[1.6] text-[#525866] max-w-[500px]">
                          {activeService.summary}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#111315] group-hover:text-[#07549E] transition-colors shrink-0">
                          <span>View Service</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. EXECUTION PROCESS */}
      <section id="process" className="py-16 md:py-24 px-5 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            {...revealProps}
            className="mb-10 md:mb-12 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
          >
            <div className="self-start md:justify-self-start">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
                <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
                Execution Process
              </span>
            </div>
            <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
              <span className="block text-[#111315]">Clear Process, Step by Step.</span>
              <span className="block heading-gradient-animated">From Inspection to Support.</span>
            </h2>
            <div className="hidden md:block" aria-hidden="true" />
          </motion.div>

          <motion.div
            {...revealProps}
            className="rounded-[28px] overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 bg-[#0B1220] shadow-[0_22px_54px_rgba(11,18,32,0.16)]"
          >
            {processSteps.map((step, idx) => (
              <div
                key={step.num}
                className={`group relative overflow-hidden p-7 md:p-8 lg:p-9 min-h-[280px] lg:min-h-[320px] flex flex-col justify-between ${
                  idx > 0 ? "border-t sm:border-t-0 lg:border-l border-white/12" : ""
                } ${
                  idx === 1 ? "sm:border-l border-white/12" : ""
                } ${
                  idx === 2 ? "sm:border-t lg:border-t-0 border-white/12" : ""
                } ${
                  idx === 3 ? "sm:border-t sm:border-l lg:border-t-0 border-white/12" : ""
                }`}
              >
                {/* Crisp full-color background photo */}
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 355px"
                  className={`object-cover ${step.objectPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                {/* Lighter balanced scrim — photos stay vibrant while text stays razor-sharp */}
                <div className="absolute inset-0 bg-[#0B1220]/42 group-hover:bg-[#0B1220]/28 transition-colors duration-500 pointer-events-none" />

                {/* Top row: crisp architectural step numeral */}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-[44px] lg:text-[52px] font-light leading-none tracking-[-0.04em] text-white/60 group-hover:text-[#EBBC02] transition-colors duration-300 tabular-nums-clean drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)]">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 mt-2 drop-shadow-[0_1px_4px_rgba(0,0,0,0.4)]">
                    Step {step.num}
                  </span>
                </div>

                {/* Dominant foreground typography */}
                <div className="relative z-10 pt-10">
                  <div className="w-8 h-[2px] bg-[#EBBC02] mb-4 transition-all duration-500 group-hover:w-14" />
                  <h3 className="text-[21px] lg:text-[23px] font-medium text-white tracking-[-0.02em] leading-tight mb-2.5 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] md:text-[14px] text-white/95 leading-[1.65] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]">
                    {step.description}
                  </p>
                </div>

                {/* Crisp bottom cobalt/gold progress bar on hover */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10">
                  <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-[#07549E] to-[#EBBC02] transition-all duration-500 ease-out" />
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. AUTHORIZED TECHNOLOGY PARTNERS */}
      <StitchPartners />

      {/* 5. INSTALLATION GALLERY */}
      <StitchGallery />

      {/* 6. GOOGLE REVIEWS */}
      <StitchGoogleReviews />

      {/* 7. SENIXGLOBAL GCC — Architectural Editorial Dossier */}
      <section id="global" className="py-10 md:py-14 px-5 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            {...revealProps}
            className="overflow-hidden rounded-[16px] bg-[#0B0F17] border border-[#1E2533]"
          >
            {/* Top Editorial Masthead Rail */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-7 lg:px-8 py-3 border-b border-white/12">
              {/* Bespoke Senixglobal Nameplate — echoes the chamfered 6S logo facet */}
              <div className="inline-flex items-center gap-3">
                <svg
                  viewBox="0 0 13 25"
                  className="w-[9px] h-[17px] shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M 5 0 L 13 0 L 13 15 L 6 25 L 0 7 Z"
                    fill="#EBBC02"
                  />
                </svg>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white">
                  Senixglobal
                </span>
                <span className="h-3.5 w-px bg-white/20 shrink-0" aria-hidden="true" />
                <span className="text-[11px] font-normal tracking-[0.04em] text-[#9AA4B5]">
                  International Brand
                </span>
              </div>

              {/* Operating Corridor Index */}
              <div className="hidden md:flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7E8A9E] tabular-nums-clean">
                <span className="text-white/90">Kerala</span>
                <span className="text-white/25" aria-hidden="true">—</span>
                <span>Saudi Arabia</span>
                <span className="text-white/25" aria-hidden="true">·</span>
                <span>Oman</span>
                <span className="text-white/25" aria-hidden="true">·</span>
                <span>UAE</span>
                <span className="text-white/25" aria-hidden="true">·</span>
                <span>Qatar</span>
              </div>
            </div>

            {/* Asymmetric Editorial Spread */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Inset rounded GCC architecture plate with balanced dark framing */}
              <div className="lg:col-span-7 p-4 sm:p-5 lg:p-6 flex lg:border-r border-white/12">
                <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px] overflow-hidden rounded-[12px] bg-[#131924]">
                  <Image
                    src="/stitch/senixglobal-gcc.png"
                    alt="Corporate lobby access control and technology standards by Senixglobal"
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              {/* Right: Editorial Copy, Hairline Ledger & Direct Gulf Desk */}
              <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-7 lg:p-8 xl:p-9 border-t lg:border-t-0 border-white/12">
                <div>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#7E8A9E]">
                    Engineering Standard · 05 Regions
                  </span>

                  <h2 className="mt-3 text-[26px] sm:text-[32px] xl:text-[36px] tracking-[-0.025em] leading-[1.1] text-white">
                    Engineering standards built for Kerala and the GCC.
                  </h2>

                  <div className="w-9 h-[2px] bg-[#EBBC02] my-4" aria-hidden="true" />

                  <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#AEB7C7] max-w-[46ch]">
                    With 15 years of hands-on execution and 1000+ completed residential and commercial installations, Sixth Sense Technologies operates internationally as Senixglobal—supporting projects across Thiruvananthapuram, Saudi Arabia, Oman, UAE, and Qatar.
                  </p>
                </div>

                {/* Hairline Proof Ledger */}
                <div className="mt-6">
                  <div className="grid grid-cols-3 border-y border-white/12 divide-x divide-white/12 mb-5">
                    <div className="py-3 pr-3">
                      <span className="block text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] leading-none text-white tabular-nums-clean">
                        15 yrs
                      </span>
                      <span className="block text-[11px] text-[#7E8A9E] mt-1 leading-snug">
                        Field execution
                      </span>
                    </div>
                    <div className="py-3 px-3 sm:px-4">
                      <span className="block text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] leading-none text-white tabular-nums-clean">
                        1000+
                      </span>
                      <span className="block text-[11px] text-[#7E8A9E] mt-1 leading-snug">
                        Installations
                      </span>
                    </div>
                    <div className="py-3 pl-3 sm:pl-4">
                      <span className="block text-[20px] sm:text-[24px] font-medium tracking-[-0.03em] leading-none text-white tabular-nums-clean">
                        05
                      </span>
                      <span className="block text-[11px] text-[#7E8A9E] mt-1 leading-snug">
                        Active markets
                      </span>
                    </div>
                  </div>

                  {/* Direct Gulf / Saudi Desk */}
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7E8A9E]">
                        Gulf / Saudi WhatsApp Only
                      </span>
                      <span className="text-[13.5px] font-medium text-white tabular-nums-clean">
                        {BUSINESS_INFO.gulfWhatsApp.display}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <BrandButton
                        href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                        variant="whatsapp"
                        size="md"
                      >
                        <FaWhatsapp className="w-4 h-4 shrink-0" />
                        <span>Gulf WhatsApp Desk</span>
                      </BrandButton>

                      <a
                        href="#countries"
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#C2CBD9] hover:text-[#EBBC02] transition-colors whitespace-nowrap"
                      >
                        <span>View 5 regions</span>
                        <ArrowDownRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 8. GLOBAL FOOTPRINT / INTERNATIONAL PRESENCE */}
      <StitchGlobalFootprint />

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <StitchFAQ />

      {/* 10. CONSULTATION & QUOTATION SECTION */}
      <section
        id="contact"
        className="py-16 md:py-24 px-5 md:px-8 bg-gradient-to-b from-white via-[#F2F7FF]/75 to-white"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left info & color-coded contact cards */}
          <motion.div {...revealProps} className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2FF] border border-[#07549E]/15 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#07549E] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EBBC02] shrink-0" />
                Book Your Assessment
              </span>
              <h2 className="text-[30px] sm:text-[38px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111315]">
                FREE Site Visit &amp; Quotation
              </h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#525866]">
                Serving Statue, Pulimood, Pattom, Kowdiar, Kazhakkoottam, Vattiyoorkavu, Manacaud, Thiruvananthapuram, and nearby areas.
                <br />
                Open {BUSINESS_INFO.workingHours}.
              </p>
            </div>

            <div className="space-y-3">
              {/* Row 1: India Call + India WhatsApp (flat, zero shadow, high-contrast executive tiles) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.indiaPhone.telHref}
                  className="flex items-center justify-between gap-2 bg-[#07549E] hover:bg-[#054482] rounded-[20px] px-4 py-4 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-white/75">
                        Call · India
                      </span>
                      <span className="block text-[14px] xl:text-[15px] font-semibold text-white tabular-nums-clean truncate mt-0.5">
                        {BUSINESS_INFO.indiaPhone.display}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#EBBC02]/15 border border-[#EBBC02]/40 text-[#EBBC02] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#0B1220] group-hover:translate-x-1"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </a>

                <a
                  href={BUSINESS_INFO.indiaPhone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 bg-[#E8F8EE] hover:bg-[#D9F3E3] rounded-[20px] px-4 py-4 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#137333]">
                        WhatsApp · India
                      </span>
                      <span className="block text-[14px] xl:text-[15px] font-semibold text-[#111315] tabular-nums-clean truncate mt-0.5">
                        {BUSINESS_INFO.indiaPhone.display}
                      </span>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#EBBC02]/20 border border-[#EBBC02]/60 text-[#A87600] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#111315] group-hover:translate-x-1"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </div>

              {/* Row 2: Gulf / Saudi (WhatsApp Only, sleek flat dark contrast tile) */}
              <a
                href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 bg-[#0B1220] hover:bg-[#131F35] rounded-[20px] px-4 py-4 hover:-translate-y-0.5 transition-all group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                      Gulf / Saudi
                    </span>
                    <span className="block text-[15px] sm:text-[16px] font-semibold text-white tabular-nums-clean truncate mt-0.5">
                      {BUSINESS_INFO.gulfWhatsApp.display}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="px-3 py-1 rounded-full bg-[#EBBC02]/15 text-[#FCD34D] text-[11px] font-semibold">
                    WhatsApp Only
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 rounded-full bg-[#EBBC02]/15 border border-[#EBBC02]/40 text-[#EBBC02] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#0B1220] group-hover:translate-x-1"
                  >
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            {...revealProps}
            className="lg:col-span-7 bg-white border border-[#07549E]/12 rounded-[24px] p-6 md:p-8 shadow-[0_14px_40px_rgba(7,84,158,0.08)] relative overflow-hidden"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#07549E] via-[#07549E] to-[#EBBC02]" />
            <SiteVisitForm
              defaultService="CCTV Installation"
              submitLabel="Book Free Site Visit"
              rightMeta={BUSINESS_INFO.email}
            />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
