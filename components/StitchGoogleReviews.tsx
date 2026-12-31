"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import reviewsFallback from "@/data/google_reviews_cache.json";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/SIXTH+SENSE+TECHNOLOGIES/@8.4936996,76.9457896,861m/data=!3m1!1e3!4m18!1m9!3m8!1s0x3b05bb1e27c99aa5:0x9c5175a40c08c79!2sSIXTH+SENSE+TECHNOLOGIES!8m2!3d8.4936996!4d76.9483645!9m1!1b1!16s%2Fg%2F11gyft3n1w!3m7!1s0x3b05bb1e27c99aa5:0x9c5175a40c08c79!8m2!3d8.4936996!4d76.9483645!9m1!1b1!16s%2Fg%2F11gyft3n1w?entry=ttu&g_ep=EgoyMDI2MDcxNC4wIKXMDSoASAFQAw%3D%3D";

interface Review {
  author_name: string;
  profile_photo_url: string;
  rating: number;
  text: string;
  relative_time_description: string;
  time: number;
}

interface ReviewsResponse {
  rating: number;
  user_ratings_total: number;
  reviews: Review[];
}

function GoogleIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={`${className} shrink-0`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function StitchGoogleReviews() {
  const [data, setData] = useState<ReviewsResponse>({
    rating: reviewsFallback.rating,
    user_ratings_total: reviewsFallback.user_ratings_total,
    reviews: reviewsFallback.reviews,
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ReviewsResponse | null) => {
        if (mounted && json && Array.isArray(json.reviews) && json.reviews.length > 0) {
          setData({
            rating: json.rating ?? 5.0,
            user_ratings_total: json.user_ratings_total ?? 98,
            reviews: json.reviews,
          });
        }
      })
      .catch(() => {
        // Keep cached verified reviews on network failure
      });
    return () => {
      mounted = false;
    };
  }, []);

  const scrollTrack = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.min(el.clientWidth * 0.8, 420));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section id="reviews" className="py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1220px] mx-auto">
        {/* Top Row: Heading + Official Google Rating Summary */}
        <motion.div
          {...revealProps}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 md:mb-12"
        >
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F7FA] border border-[#E3E7EE] text-[12px] font-semibold text-[#111315]">
              <GoogleIcon className="w-4 h-4" />
              <span>Google Reviews</span>
            </div>
            <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#111315]">
              What our clients say.
            </h2>
            <p className="text-[14px] md:text-[15px] text-[#525866] max-w-[440px] leading-[1.6]">
              Verified feedback from homeowners and commercial clients on our Google Business profile.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden bg-[#0B1220] border border-white/10 shadow-[0_20px_50px_rgba(11,18,32,0.24)] rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              {/* Subtle ambient brand glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#07549E]/35 blur-2xl" />

              <div className="relative z-10 flex items-center gap-4">
                <div className="w-13 h-13 rounded-[18px] bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <GoogleIcon className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[28px] font-semibold tracking-[-0.03em] text-white leading-none tabular-nums-clean">
                      {data.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 text-[#EBBC02] fill-[#EBBC02]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] text-slate-300 mt-1 tabular-nums-clean">
                    Based on {data.user_ratings_total} Google Reviews
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#07549E] hover:bg-[#0967C2] text-white text-[13px] font-semibold shrink-0 shadow-[0_8px_22px_rgba(7,84,158,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>Write a Review</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Carousel Track */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory pb-3 -mx-5 px-5 md:mx-0 md:px-0"
          style={{ scrollbarWidth: "none" }}
        >
          {data.reviews.map((review, idx) => (
            <motion.article
              key={`${review.author_name}-${idx}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: Math.min(idx, 3) * 0.05, ease: easeCurve }}
              className="bg-[#F5F7FA] rounded-[24px] p-6 w-[300px] sm:w-[350px] lg:w-[376px] shrink-0 snap-start flex flex-col justify-between min-h-[250px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? "text-[#EBBC02] fill-[#EBBC02]"
                            : "text-[#D0D7E2]"
                        }`}
                      />
                    ))}
                  </div>
                  <GoogleIcon className="w-4.5 h-4.5" />
                </div>

                <p className="text-[14px] leading-[1.65] text-[#111315] line-clamp-5">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-5 mt-5 border-t border-[#E3E7EE]/80">
                <div className="w-9 h-9 rounded-full bg-[#EAF2FF] text-[#07549E] flex items-center justify-center text-[12px] font-semibold shrink-0">
                  {getInitials(review.author_name)}
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-semibold text-[#111315] truncate">
                    {review.author_name}
                  </div>
                  <div className="text-[11px] text-[#525866] truncate">
                    {review.relative_time_description} · Google
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Controls + View All Link */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#07549E] hover:underline"
          >
            <GoogleIcon className="w-4 h-4" />
            <span>View all reviews on Google Maps</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              aria-label="Previous reviews"
              className="stitch-btn-secondary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              aria-label="Next reviews"
              className="stitch-btn-secondary w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
