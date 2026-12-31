"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const galleryItems = [
  {
    src: "/images/driveway-surveillance-bullet-security-camera-kowdiar.webp",
    title: "Driveway Surveillance",
    category: "CCTV Installation",
    location: "Kowdiar, Thiruvananthapuram",
  },
  {
    src: "/images/heavy-duty-automatic-driveway-swing-gate-muscat.png",
    title: "Automatic Driveway Gate",
    category: "Gate Automation",
    location: "Muscat, Oman",
  },
  {
    src: "/images/smart-intercom-villa-gate-video-door-phone-sasthamangalam.webp",
    title: "Villa Gate Intercom",
    category: "Video Door Phone",
    location: "Sasthamangalam, Thiruvananthapuram",
  },
  {
    src: "/images/biometric-entrance-gateway-access-control-trivandrum.webp",
    title: "Biometric Entrance Gateway",
    category: "Access Control & Biometrics",
    location: "Technopark, Thiruvananthapuram",
  },
  {
    src: "/images/enterprise-structured-server-rack-networking-pulimoodu.webp",
    title: "Structured Server Rack",
    category: "IT Infrastructure",
    location: "Pulimood, Thiruvananthapuram",
  },
  {
    src: "/images/smart-home-automation-wall-controller-panel-dubai.png",
    title: "Wall Controller Panel",
    category: "Home Automation",
    location: "Dubai, UAE",
  },
];

export default function StitchGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((prev) =>
          prev === null ? null : (prev + 1) % galleryItems.length
        );
      if (e.key === "ArrowLeft")
        setActiveIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + galleryItems.length) % galleryItems.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  return (
    <section id="gallery" className="py-16 md:py-20 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {galleryItems.map((item, idx) => (
            <motion.button
              key={item.src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: easeCurve }}
              className="stitch-card group relative text-left overflow-hidden rounded-[22px] aspect-[4/3] w-full cursor-pointer"
            >
              <Image
                src={item.src}
                alt={`${item.title} — ${item.location}`}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
                className="object-cover stitch-card-img"
              />

              {/* Frosted glassmorphism caption bar inside bottom of image */}
              <div className="absolute inset-x-3 bottom-3 z-10 rounded-[16px] bg-white/78 backdrop-blur-md border border-white/70 shadow-[0_8px_24px_rgba(17,19,21,0.12)] px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors duration-200 group-hover:bg-white/88">
                <div className="min-w-0">
                  <div className="text-[14px] md:text-[15px] font-semibold text-[#111315] tracking-[-0.01em] truncate leading-tight">
                    {item.title}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[11px] md:text-[12px] text-[#3B4252] mt-0.5 truncate leading-tight">
                    <MapPin className="w-3 h-3 text-[#07549E] shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] md:text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/90 text-[#07549E] border border-[#E3E7EE]/80">
                  {item.category.split(" ")[0]}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#111315]/85 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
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
                  (activeIdx - 1 + galleryItems.length) % galleryItems.length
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
                setActiveIdx((activeIdx + 1) % galleryItems.length);
              }}
              aria-label="Next image"
              className="absolute right-4 md:right-6 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              key={activeIdx}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: easeCurve }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white rounded-[24px] overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[#F5F7FA]">
                <Image
                  src={galleryItems[activeIdx].src}
                  alt={galleryItems[activeIdx].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>
              <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[16px] font-semibold text-[#111315]">
                    {galleryItems[activeIdx].title}
                  </div>
                  <div className="text-[13px] text-[#525866]">
                    {galleryItems[activeIdx].category} ·{" "}
                    {galleryItems[activeIdx].location}
                  </div>
                </div>
                <span className="text-[12px] font-medium text-[#868E9C] tabular-nums-clean">
                  {activeIdx + 1} / {galleryItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
