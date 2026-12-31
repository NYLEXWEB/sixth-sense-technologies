"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

interface GalleryItem {
  num: string;
  src: string;
  title: string;
  category: string;
  location: string;
  region: "Kerala" | "GCC";
  spanClass: string;
  aspectClass: string;
}

const galleryItems: GalleryItem[] = [
  {
    num: "01",
    src: "/images/driveway-surveillance-bullet-security-camera-kowdiar.webp",
    title: "Driveway Surveillance",
    category: "CCTV Installation",
    location: "Kowdiar, Thiruvananthapuram",
    region: "Kerala",
    spanClass: "lg:col-span-7",
    aspectClass: "aspect-[16/10] lg:aspect-[16/9.5]",
  },
  {
    num: "02",
    src: "/images/heavy-duty-automatic-driveway-swing-gate-muscat.png",
    title: "Automatic Driveway Gate",
    category: "Gate Automation",
    location: "Muscat, Oman",
    region: "GCC",
    spanClass: "lg:col-span-5",
    aspectClass: "aspect-[4/3] lg:aspect-[5/4.18]",
  },
  {
    num: "03",
    src: "/images/smart-intercom-villa-gate-video-door-phone-sasthamangalam.webp",
    title: "Villa Gate Intercom",
    category: "Video Door Phone",
    location: "Sasthamangalam, Thiruvananthapuram",
    region: "Kerala",
    spanClass: "lg:col-span-4",
    aspectClass: "aspect-[4/3] lg:aspect-[4/4.2]",
  },
  {
    num: "04",
    src: "/images/biometric-entrance-gateway-access-control-trivandrum.webp",
    title: "Biometric Entrance Gateway",
    category: "Access Control & Biometrics",
    location: "Technopark, Thiruvananthapuram",
    region: "Kerala",
    spanClass: "lg:col-span-4",
    aspectClass: "aspect-[4/3] lg:aspect-[4/4.2]",
  },
  {
    num: "05",
    src: "/images/smart-home-automation-wall-controller-panel-dubai.png",
    title: "Wall Controller Panel",
    category: "Home Automation",
    location: "Dubai, UAE",
    region: "GCC",
    spanClass: "lg:col-span-4",
    aspectClass: "aspect-[4/3] lg:aspect-[4/4.2]",
  },
];

type FilterKey = "All" | "Kerala" | "GCC";

export default function StitchGallery() {
  const [regionFilter, setRegionFilter] = useState<FilterKey>("All");
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (regionFilter === "All") return galleryItems;
    return galleryItems.filter((item) => item.region === regionFilter);
  }, [regionFilter]);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      if (e.key === "ArrowLeft")
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx, visibleItems.length]);

  const filters: { key: FilterKey; label: string; count: number }[] = [
    { key: "All", label: "All Projects", count: galleryItems.length },
    {
      key: "Kerala",
      label: "Thiruvananthapuram",
      count: galleryItems.filter((i) => i.region === "Kerala").length,
    },
    {
      key: "GCC",
      label: "GCC Region",
      count: galleryItems.filter((i) => i.region === "GCC").length,
    },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Aligned Kicker Left + 2-Line Centered Gradient Heading */}
        <motion.div
          {...revealProps}
          className="mb-8 md:mb-10 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
        >
          <div className="self-start md:justify-self-start">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
              <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
              Recent Work
            </span>
          </div>
          <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
            <span className="block text-[#111315]">Real Installations.</span>
            <span className="block heading-gradient-animated">Across Kerala &amp; the GCC.</span>
          </h2>
          <div className="hidden md:block" aria-hidden="true" />
        </motion.div>

        {/* Minimal Editorial Underline Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 border-b border-[#E3E7EE] mb-10 md:mb-12">
          {filters.map((f) => {
            const isActive = regionFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setRegionFilter(f.key);
                  setActiveIdx(null);
                }}
                className={`relative pb-3.5 text-[13px] md:text-[14px] tracking-[0.01em] transition-colors cursor-pointer whitespace-nowrap ${isActive
                  ? "text-[#111315] font-semibold"
                  : "text-[#868E9C] hover:text-[#111315] font-medium"
                  }`}
              >
                <span>{f.label}</span>
                <span className="ml-1.5 text-[11px] tabular-nums-clean opacity-70">
                  {String(f.count).padStart(2, "0")}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter-underline"
                    transition={{ duration: 0.28, ease: easeCurve }}
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#07549E]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Spread (7/5 + 4/4/4) with Sharp Square Edges */}
        <AnimatePresence mode="wait">
          <motion.div
            key={regionFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: easeCurve }}
            className={
              regionFilter === "All"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10"
                : "grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-10"
            }
          >
            {visibleItems.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group text-left cursor-pointer flex flex-col ${regionFilter === "All" ? item.spanClass : ""
                  }`}
              >
                {/* Sharp Square-Cornered Borderless Photograph */}
                <div
                  className={`relative w-full overflow-hidden rounded-none bg-[#F5F7FA] ${
                    regionFilter === "All"
                      ? item.aspectClass
                      : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={`${item.title} — ${item.location}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  {/* Subtle hover-only inspect button */}
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-none bg-white/95 text-[#07549E] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Printed-Monograph Style Hairline Caption Below */}
                <div className="mt-3.5 pt-3 border-t border-[#E3E7EE] flex items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="text-[11px] font-semibold tabular-nums-clean text-[#07549E] shrink-0">
                      {item.num}
                    </span>
                    <h3 className="text-[16px] md:text-[17px] font-medium text-[#111315] group-hover:text-[#07549E] transition-colors tracking-[-0.015em] truncate">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-[12px] text-[#525866] text-right shrink-0 truncate max-w-[46%]">
                    <span className="hidden sm:inline text-[#868E9C]">
                      {item.category} ·{" "}
                    </span>
                    <span>{item.location.split(",")[0]}</span>
                  </div>
                </div>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal Architectural Lightbox (Square Corners) */}
      <AnimatePresence>
        {activeIdx !== null && visibleItems[activeIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#0B1220]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
            onClick={() => setActiveIdx(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close gallery preview"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx(
                  (activeIdx - 1 + visibleItems.length) % visibleItems.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-4 md:left-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIdx((activeIdx + 1) % visibleItems.length);
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={visibleItems[activeIdx].src}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22, ease: easeCurve }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-white rounded-none overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#F5F7FA]">
                <Image
                  src={visibleItems[activeIdx].src}
                  alt={visibleItems[activeIdx].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
              <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E7EE]">
                <div className="flex items-baseline gap-3">
                  <span className="text-[12px] font-semibold text-[#07549E] tabular-nums-clean">
                    {visibleItems[activeIdx].num}
                  </span>
                  <div>
                    <div className="text-[16px] font-medium text-[#111315]">
                      {visibleItems[activeIdx].title}
                    </div>
                    <div className="text-[12.5px] text-[#525866]">
                      {visibleItems[activeIdx].category} ·{" "}
                      {visibleItems[activeIdx].location}
                    </div>
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#868E9C] tabular-nums-clean">
                  {String(activeIdx + 1).padStart(2, "0")} /{" "}
                  {String(visibleItems.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
