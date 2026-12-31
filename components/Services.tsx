"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { coreServicesList, additionalServicesList } from "@/data/services";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Tag } from "lucide-react";

export default function Services() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const totalExtra = additionalServicesList.length;

  const getStepWidth = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return 320;
    const firstCard = container.querySelector<HTMLElement>("[data-service-card]");
    if (!firstCard) return 320;
    return firstCard.offsetWidth + 24;
  }, []);

  const updateActiveFromScroll = useCallback(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const step = getStepWidth();
    const rawIdx = Math.round(container.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(rawIdx, 0), totalExtra - 1));
  }, [getStepWidth, totalExtra]);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const target = container.querySelectorAll<HTMLElement>("[data-service-card]")[index];
    if (!target) return;
    container.scrollTo({
      left: Math.max(0, target.offsetLeft - 24),
      behavior: "smooth",
    });
    setActiveIndex(index);
  }, []);

  const scroll = useCallback(
    (direction: "left" | "right") => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const step = getStepWidth();
      if (direction === "right") {
        if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 20) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollTo({ left: container.scrollLeft + step, behavior: "smooth" });
        }
      } else {
        if (container.scrollLeft <= 10) {
          container.scrollTo({ left: container.scrollWidth, behavior: "smooth" });
        } else {
          container.scrollTo({ left: Math.max(0, container.scrollLeft - step), behavior: "smooth" });
        }
      }
    },
    [getStepWidth]
  );

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleInteractionStart = () => {
      isInteractingRef.current = true;
      setIsPaused(true);
    };
    const handleInteractionEnd = () => {
      isInteractingRef.current = false;
      setIsPaused(false);
    };

    container.addEventListener("mouseenter", handleInteractionStart);
    container.addEventListener("mouseleave", handleInteractionEnd);
    container.addEventListener("touchstart", handleInteractionStart, { passive: true });
    container.addEventListener("touchend", handleInteractionEnd, { passive: true });
    container.addEventListener("scroll", updateActiveFromScroll, { passive: true });

    const intervalId = setInterval(() => {
      if (isInteractingRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = container;
      if (scrollLeft + clientWidth >= scrollWidth - 20) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollTo({ left: scrollLeft + getStepWidth(), behavior: "smooth" });
      }
    }, 4200);

    return () => {
      clearInterval(intervalId);
      container.removeEventListener("mouseenter", handleInteractionStart);
      container.removeEventListener("mouseleave", handleInteractionEnd);
      container.removeEventListener("touchstart", handleInteractionStart);
      container.removeEventListener("touchend", handleInteractionEnd);
      container.removeEventListener("scroll", updateActiveFromScroll);
    };
  }, [getStepWidth, updateActiveFromScroll]);

  return (
    <section id="services" className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="w-full relative z-10">
        {/* Core Services Header */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-contact inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary mb-3.5">
              Our Core Services
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-text-dark tracking-tighter leading-tight mb-3">
              Security, Automation &amp; IT Services
            </h2>
            <p className="text-text-muted text-sm sm:text-base leading-relaxed max-w-2xl font-medium">
              Explore our seven specialized services in Thiruvananthapuram. Select any service below to view capabilities, pricing details, and FAQs.
            </p>
          </div>
          <div className="font-contact text-xs font-semibold text-text-muted shrink-0">
            Free Site Visit &amp; Quotation Available
          </div>
        </div>

        {/* 7 Core Services Grid — All Immediately Visible & Linked to Dedicated Pages */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
            {coreServicesList.map((service, idx) => {
              const Icon = service.icon;
              const isDarkFeatured = Boolean(service.featured);
              const isConfirmedPrice =
                service.pricing && service.pricing.startsWith("Starting from");

              if (isDarkFeatured) {
                return (
                  <article
                    key={service.title}
                    className="service-dark-card bg-text-dark group relative flex flex-col justify-between overflow-hidden h-full sm:col-span-2 lg:col-span-1 xl:col-span-2"
                  >
                    <div className="grid grid-cols-1 xl:grid-cols-12 h-full">
                      {/* Showcase Image */}
                      <div className="relative w-full h-[210px] xl:h-full xl:col-span-6 overflow-hidden">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          sizes="(max-width: 1280px) 100vw, 360px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t xl:bg-gradient-to-r from-[#0d1424] via-[#0d1424]/25 to-transparent" />
                        {service.badge && (
                          <div className="service-featured-badge absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
                            <Sparkles className="w-3 h-3 shrink-0" />
                            <span>{service.badge}</span>
                          </div>
                        )}
                        <span className="service-card-index absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[10px] font-semibold backdrop-blur-sm">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="relative p-6 xl:col-span-6 flex flex-col justify-between">
                        <div>
                          <div className="w-11 h-11 rounded-2xl bg-primary border border-white/15 flex items-center justify-center text-white mb-4 group-hover:scale-105 transition-transform">
                            <Icon className="w-5 h-5" />
                          </div>

                          <h3 className="text-[24px] font-extrabold tracking-tight leading-tight mb-2.5 text-white">
                            {service.title}
                          </h3>

                          <p className="text-[13px] leading-relaxed font-medium mb-4 text-slate-300">
                            {service.description}
                          </p>

                          {service.pricing && (
                            <div className="font-contact inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold mb-4">
                              <Tag className="w-3.5 h-3.5 text-[#7cc4fa] shrink-0" />
                              <span>{service.pricing}</span>
                            </div>
                          )}

                          {service.highlights && service.highlights.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {service.highlights.map((chip) => (
                                <span
                                  key={chip}
                                  className="service-dark-chip inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <Link
                          href={service.href}
                          className="service-dark-cta mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-[12px] font-semibold transition-colors"
                        >
                          <span>View Gate Automation</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={service.title}
                  className="service-card group relative flex flex-col justify-between overflow-hidden h-full"
                >
                  {/* Card Image */}
                  <Link
                    href={service.href}
                    className="relative w-full h-[175px] overflow-hidden bg-slate-50 shrink-0 block"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-60 transition-opacity" />
                    <span className="service-card-index absolute top-3.5 right-3.5 px-2 py-0.5 rounded-full text-[10px] font-semibold backdrop-blur-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>

                  {/* Card Details */}
                  <div className="relative px-5 -mt-5 flex-grow flex flex-col justify-between pb-5 z-10">
                    <div>
                      <div
                        className={`w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center ${service.iconColor} shadow-sm mb-3.5 group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-4.5 h-4.5 shrink-0" />
                      </div>

                      <h3 className="text-[19px] font-black tracking-tight leading-snug mb-2">
                        <Link href={service.href} className="hover:text-primary transition-colors">
                          {service.title}
                        </Link>
                      </h3>

                      <p className="text-[12.5px] leading-relaxed font-medium mb-4">
                        {service.description}
                      </p>

                      {service.pricing && (
                        <div
                          className={`font-contact inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                            isConfirmedPrice
                              ? "bg-primary/10 border border-primary/20 text-primary"
                              : "bg-slate-100 border border-slate-200 text-slate-700"
                          }`}
                        >
                          <Tag className="w-3 h-3 shrink-0" />
                          <span>{service.pricing}</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-3.5 mt-4 border-t border-slate-100">
                      <Link
                        href={service.href}
                        className="font-contact inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-primary transition-all group-hover:gap-2.5"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Preserved Additional & Enterprise Capabilities Carousel */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-6 pt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="font-contact text-[10px] font-bold uppercase tracking-widest text-primary block mb-1.5">
              Additional Capabilities
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-text-dark tracking-tight">
              Networking &amp; Enterprise Solutions
            </h3>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5 pr-3 border-r border-slate-200">
              <span
                className={`w-2 h-2 rounded-full transition-colors ${
                  isPaused ? "bg-amber-400" : "bg-emerald-500 animate-pulse"
                }`}
              />
              <span className="service-meta-counter text-xs font-medium">
                <strong>{String(activeIndex + 1).padStart(2, "0")}</strong> /{" "}
                {String(totalExtra).padStart(2, "0")}
              </span>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => scroll("left")}
                className="w-10 h-10 rounded-full border border-border-light bg-white flex items-center justify-center text-text-dark hover:text-primary hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer"
                aria-label="Previous capability"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                className="w-10 h-10 rounded-full border border-border-light bg-white flex items-center justify-center text-text-dark hover:text-primary hover:border-primary/40 hover:shadow-md transition-all duration-200 cursor-pointer"
                aria-label="Next capability"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-full overflow-hidden select-none">
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 md:px-12 py-4 scrollbar-none"
            style={{ WebkitOverflowScrolling: "touch" }}
          >
            {additionalServicesList.map((service, idx) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  data-service-card
                  className="service-card group relative flex flex-col justify-between overflow-hidden w-[270px] sm:w-[308px] h-[350px] shrink-0 snap-start"
                >
                  <div className="relative w-full h-[150px] overflow-hidden bg-slate-50 shrink-0">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="308px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-60 transition-opacity" />
                    <span className="service-card-index absolute top-3.5 right-3.5 px-2 py-0.5 rounded-full text-[10px] font-semibold backdrop-blur-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative px-5 -mt-5 flex-grow flex flex-col justify-between pb-5 z-10">
                    <div>
                      <div
                        className={`w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center ${service.iconColor} shadow-sm mb-3 group-hover:scale-105 transition-transform`}
                      >
                        <Icon className="w-4.5 h-4.5 shrink-0" />
                      </div>
                      <h4 className="text-[17px] font-black tracking-tight leading-snug mb-1.5">
                        {service.title}
                      </h4>
                      <p className="text-[12.5px] leading-relaxed font-medium line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                    <div className="pt-3 mt-3 border-t border-slate-100">
                      <Link
                        href={service.href}
                        className="font-contact inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-primary transition-all group-hover:gap-2.5"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-2 flex items-center justify-center gap-1.5">
          {additionalServicesList.map((service, idx) => (
            <button
              key={service.title}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Go to ${service.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx
                  ? "w-7 bg-primary"
                  : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
