"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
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
    alt: "Field engineers conducting a free site visit at a Kerala residence",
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
  { label: "Gate Automation · From ₹35,000" },
  { label: "Smart Door Lock · From ₹4,500" },
  { label: "Video Door Phone" },
  { label: "Home Automation" },
  { label: "Access Control & Biometrics" },
  { label: "IT Infrastructure" },
  { label: "Free Site Visit & Quotation" },
  { label: "Thiruvananthapuram & GCC · Senixglobal" },
  { label: "Open 9:00 AM – 9:00 PM" },
];

export default function StitchHome() {
  return (
    <main className="flex-1 w-full bg-white">
      {/* 1. HERO SECTION — Fits cleanly in a single viewport screen */}
      <section
        id="home"
        className="relative w-full min-h-[600px] lg:h-[100svh] lg:max-h-[900px] flex flex-col justify-between overflow-hidden bg-white"
      >
        {/* Full-bleed Hero Background Photography */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <Image
            src="/stitch/hero-bg-v2.jpg"
            alt="Modern residence showcasing outdoor CCTV camera, automatic sliding gate, and Smart Door Lock entrance by Sixth Sense Technologies"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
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
                "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.68) 54%, rgba(255,255,255,0.22) 82%, rgba(255,255,255,0.5) 100%)",
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-8 pt-28 md:pt-32 pb-10 flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCurve }}
            className="max-w-[700px] text-center flex flex-col items-center"
          >
            {/* Editorial Architectural Eyebrow (no cliché pill badge) */}
            <div className="inline-flex items-center gap-3.5 mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#07549E]">
              <span className="w-8 h-[1.5px] bg-[#EBBC02] shrink-0" aria-hidden="true" />
              <span>
                Thiruvananthapuram &amp; GCC
                <span className="mx-2 text-[#868E9C] font-normal">/</span>
                <span className="text-[#111315]">Senixglobal</span>
              </span>
              <span className="w-8 h-[1.5px] bg-[#EBBC02] shrink-0" aria-hidden="true" />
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

      {/* 2. SEVEN ENGINEERED SYSTEMS (BENTO GRID) */}
      <section id="services" className="py-16 md:py-24 px-5 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            {...revealProps}
            className="mb-10 md:mb-12 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
          >
            <div className="self-start md:justify-self-start">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
                <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
                Core Solutions
              </span>
            </div>
            <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
              <span className="block text-[#111315]">Seven Engineered Systems.</span>
              <span className="block heading-gradient-animated">Built for Every Space.</span>
            </h2>
            <div className="hidden md:block" aria-hidden="true" />
          </motion.div>

          {/* Row 1: Two large featured cards (CCTV + Gate Automation) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <motion.div {...revealProps}>
              <Link
                href="/cctv-installation-thiruvananthapuram"
                className="stitch-card block p-4 md:p-5 h-full group"
              >
                <div className="relative w-full aspect-[16/9] rounded-[18px] overflow-hidden bg-white">
                  <Image
                    src="/stitch/cctv.png"
                    alt="CCTV Installation in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 768px) 100vw, 580px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF2FF] text-[#07549E] text-[11px] md:text-[12px] font-semibold tabular-nums-clean">
                      4-Camera Package Starting from ₹15,000
                    </span>
                    <ArrowUpRight className="w-4.5 h-4.5 text-[#525866] group-hover:text-[#07549E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>
                  <h3 className="text-[20px] md:text-[22px] font-semibold text-[#111315] tracking-[-0.02em]">
                    CCTV Installation
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-[#525866] leading-[1.55] mt-1">
                    Indoor and outdoor IP and analog surveillance with NVR/DVR recording, night vision, and mobile viewing.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div {...revealProps}>
              <Link
                href="/gate-automation-thiruvananthapuram"
                className="stitch-card block p-4 md:p-5 h-full group"
              >
                <div className="relative w-full aspect-[16/9] rounded-[18px] overflow-hidden bg-white">
                  <Image
                    src="/stitch/gate-automation.png"
                    alt="Gate Automation in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 768px) 100vw, 580px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF2FF] text-[#07549E] text-[11px] md:text-[12px] font-semibold tabular-nums-clean">
                      Starting from ₹35,000
                    </span>
                    <ArrowUpRight className="w-4.5 h-4.5 text-[#525866] group-hover:text-[#07549E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>
                  <h3 className="text-[20px] md:text-[22px] font-semibold text-[#111315] tracking-[-0.02em]">
                    Gate Automation
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-[#525866] leading-[1.55] mt-1">
                    Automatic sliding and swing gate motors with remote control, safety photocells, and access integration.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Row 2: Three medium cards (Smart Door Lock, Video Door Phone, Home Automation) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
            <motion.div {...revealProps}>
              <Link
                href="/smart-door-lock-thiruvananthapuram"
                className="stitch-card block p-4 h-full group"
              >
                <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-white">
                  <Image
                    src="/stitch/smart-door-lock.png"
                    alt="Smart Door Lock in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#EAF2FF] text-[#07549E] text-[11px] font-semibold tabular-nums-clean">
                      Starting from ₹4,500
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#07549E] transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[18px] md:text-[19px] font-semibold text-[#111315] tracking-[-0.015em]">
                    Smart Door Lock
                  </h3>
                  <p className="text-[13px] text-[#525866] leading-[1.55] mt-1">
                    Keyless entry systems for homes, villas, and offices with model-matched access options.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div {...revealProps}>
              <Link
                href="/video-door-phone-thiruvananthapuram"
                className="stitch-card block p-4 h-full group"
              >
                <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-white">
                  <Image
                    src="/stitch/video-door-phone.png"
                    alt="Video Door Phone in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-[#525866] text-[11px] font-medium">
                      Contact Us for Pricing &amp; Quotation
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#07549E] transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[18px] md:text-[19px] font-semibold text-[#111315] tracking-[-0.015em]">
                    Video Door Phone
                  </h3>
                  <p className="text-[13px] text-[#525866] leading-[1.55] mt-1">
                    Two-way audio-video visitor verification for gates, villas, and multi-unit apartments.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div {...revealProps}>
              <Link
                href="/home-automation-thiruvananthapuram"
                className="stitch-card block p-4 h-full group"
              >
                <div className="relative w-full aspect-[4/3] rounded-[16px] overflow-hidden bg-white">
                  <Image
                    src="/stitch/home-automation.png"
                    alt="Home Automation in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="pt-4 px-1 pb-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white text-[#525866] text-[11px] font-medium">
                      Contact Us for Pricing &amp; Quotation
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#07549E] transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[18px] md:text-[19px] font-semibold text-[#111315] tracking-[-0.015em]">
                    Home Automation
                  </h3>
                  <p className="text-[13px] text-[#525866] leading-[1.55] mt-1">
                    Lighting, appliance, and smart switch control designed around everyday residential routines.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Row 3: Two wide horizontal cards (Access Control & Biometrics + IT Infrastructure) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <motion.div {...revealProps}>
              <Link
                href="/access-control-biometrics-thiruvananthapuram"
                className="stitch-card flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-5 p-4 h-full group"
              >
                <div className="relative w-full sm:w-[190px] aspect-[16/10] sm:aspect-square rounded-[16px] overflow-hidden bg-white shrink-0">
                  <Image
                    src="/stitch/access-control.png"
                    alt="Access Control & Biometric Systems in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 640px) 100vw, 190px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="flex-1 min-w-0 px-1 pb-1 sm:py-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-medium text-[#525866]">
                      Contact Us for Pricing &amp; Quotation
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#07549E] transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[19px] md:text-[20px] font-semibold text-[#111315] tracking-[-0.015em]">
                    Access Control &amp; Biometrics
                  </h3>
                  <p className="text-[13px] text-[#525866] leading-[1.55] mt-1.5">
                    Fingerprint, RFID, and attendance terminals with door access controllers for offices and facilities.
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div {...revealProps}>
              <Link
                href="/it-infrastructure-thiruvananthapuram"
                className="stitch-card flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-5 p-4 h-full group"
              >
                <div className="relative w-full sm:w-[190px] aspect-[16/10] sm:aspect-square rounded-[16px] overflow-hidden bg-white shrink-0">
                  <Image
                    src="/stitch/it-infrastructure.png"
                    alt="IT Infrastructure Solutions in Thiruvananthapuram"
                    fill
                    sizes="(max-width: 640px) 100vw, 190px"
                    className="object-cover stitch-card-img"
                  />
                </div>
                <div className="flex-1 min-w-0 px-1 pb-1 sm:py-1">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-medium text-[#525866]">
                      Contact Us for Pricing &amp; Quotation
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#525866] group-hover:text-[#07549E] transition-colors shrink-0" />
                  </div>
                  <h3 className="text-[19px] md:text-[20px] font-semibold text-[#111315] tracking-[-0.015em]">
                    IT Infrastructure
                  </h3>
                  <p className="text-[13px] text-[#525866] leading-[1.55] mt-1.5">
                    Structured CAT6/CAT7 cabling, fiber optic links, network racks, and server setup for offices.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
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

      {/* 7. SENIXGLOBAL GCC — Floating Dark Showcase Card */}
      <section id="global" className="py-16 md:py-24 px-5 md:px-8">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            {...revealProps}
            className="relative overflow-hidden rounded-[32px] bg-[#0B1220] p-6 sm:p-8 lg:p-12 shadow-[0_28px_70px_rgba(11,18,32,0.26)] border border-white/10"
          >
            {/* Subtle ambient brand-blue glow */}
            <div className="pointer-events-none absolute -top-28 -right-24 w-[380px] h-[380px] rounded-full bg-[#07549E]/35 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 w-[280px] h-[280px] rounded-full bg-[#EBBC02]/10 blur-3xl" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[16/10] rounded-[22px] overflow-hidden bg-white/5 ring-1 ring-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
                  <Image
                    src="/stitch/senixglobal-gcc.png"
                    alt="Corporate lobby access control and technology standards by Senixglobal"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBBC02]/15 border border-[#EBBC02]/30 text-[#FCD34D] text-[12px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EBBC02] shrink-0" />
                  International Brand · Senixglobal
                </div>
                <h2 className="text-[28px] sm:text-[36px] md:text-[40px] font-semibold tracking-[-0.025em] leading-[1.12] text-white">
                  Engineering standards built for Kerala and the GCC.
                </h2>
                <p className="text-[15px] leading-[1.65] text-slate-300 max-w-[500px]">
                  With 15 years of hands-on execution and 1000+ completed residential and commercial installations, Sixth Sense Technologies operates internationally as Senixglobal—supporting projects across Thiruvananthapuram, Saudi Arabia, Oman, UAE, and Qatar.
                </p>
                <div className="pt-2">
                  <a
                    href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums-clean inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-[13px] font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all"
                  >
                    <FaWhatsapp className="w-4.5 h-4.5 shrink-0" />
                    <span>
                      Gulf / Saudi WhatsApp Only ({BUSINESS_INFO.gulfWhatsApp.display})
                    </span>
                  </a>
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

      {/* 10. FREE SITE VISIT & QUOTATION SECTION */}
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
                Free Site Visit &amp; Quotation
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
                  className="flex items-center gap-3.5 bg-[#07549E] hover:bg-[#054482] rounded-[20px] px-4 py-4 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-white/75">
                      Call · India
                    </span>
                    <span className="block text-[15px] font-semibold text-white tabular-nums-clean truncate mt-0.5">
                      {BUSINESS_INFO.indiaPhone.display}
                    </span>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.indiaPhone.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 bg-[#E8F8EE] hover:bg-[#D9F3E3] rounded-[20px] px-4 py-4 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <FaWhatsapp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#137333]">
                      WhatsApp · India
                    </span>
                    <span className="block text-[15px] font-semibold text-[#111315] tabular-nums-clean truncate mt-0.5">
                      {BUSINESS_INFO.indiaPhone.display}
                    </span>
                  </div>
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
                <span className="shrink-0 px-3 py-1 rounded-full bg-[#EBBC02]/15 text-[#FCD34D] text-[11px] font-semibold">
                  WhatsApp Only
                </span>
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
              submitLabel="Request Free Site Visit"
              rightMeta={BUSINESS_INFO.email}
            />
          </motion.div>
        </div>
      </section>
    </main>
  );
}
