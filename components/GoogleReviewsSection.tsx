"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import reviewsFallback from "@/data/google_reviews_cache.json";
import BrandButton from "@/components/BrandButton";

const easeCurve = [0.22, 1, 0.36, 1] as const;

const revealProps = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const },
  transition: { duration: 0.5, ease: easeCurve },
};

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/SIXTH+SENSE+TECHNOLOGIES/@8.4936996,76.9457896,861m/data=!3m1!1e3!4m18!1m9!3m8!1s0x3b05bb1e27c99aa5:0x9c5175a40c08c79!2sSIXTH+SENSE+TECHNOLOGIES!8m2!3d8.4936996!4d76.9483645!9m1!1b1!16s%2Fg%2F11gyft3n1w!3m7!1s0x3b05bb1e27c99aa5:0x9c5175a40c08c79!8m2!3d8.4936996!4d76.9483645!9m1!1b1!16s%2Fg%2F11gyft3n1w?entry=ttu&g_ep=EgoyMDI2MDcxNC4wIKXMDSoASAFQAw%3D%3D";

const GOOGLE_WRITE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJpZrJJx67BTsReYzAQFoXxQk";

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

function GoogleStarRow({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const svgClass = size === "md" ? "w-[18px] h-[18px]" : "w-[15px] h-[15px]";

  return (
    <div
      role="img"
      className="flex items-center gap-[3px]"
      aria-label={`${rating} out of 5 stars`}
    >
      {[...Array(5)].map((_, i) => {
        const filled = i < Math.round(rating);
        return (
          <svg
            key={i}
            viewBox="0 0 24 24"
            className={`${svgClass} shrink-0`}
            aria-hidden="true"
          >
            <path
              d="M12 1.75l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.52l-6.18 3.24 1.18-6.88-5-4.87 6.91-1L12 1.75z"
              fill={filled ? "#FBBC04" : "#DFE4EC"}
            />
          </svg>
        );
      })}
    </div>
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

export default function GoogleReviewsSection() {
  const [data, setData] = useState<ReviewsResponse>({
    rating: reviewsFallback.rating,
    user_ratings_total: reviewsFallback.user_ratings_total,
    reviews: reviewsFallback.reviews,
  });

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

  // Build seamless duplicated track for continuous right-bound curved auto-scroll
  const loopReviews = useMemo(() => {
    const items = data.reviews;
    if (items.length === 0) return [];
    return [...items, ...items];
  }, [data.reviews]);

  // Subtle repeating arc offsets & soft tilts to give a gentle rounded feel (never harsh)
  const arcStyles = [
    "translate-y-2.5 -rotate-[1.2deg]",
    "-translate-y-1 rotate-[0.4deg]",
    "-translate-y-2.5 -rotate-[0.6deg]",
    "translate-y-1 rotate-[1.2deg]",
  ];

  return (
    <section id="reviews" className="cv-auto py-16 md:py-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Header: Kicker Left Aligned Inline with Centered 2-Line Heading */}
        <motion.div
          {...revealProps}
          className="mb-8 md:mb-10 flex flex-col items-center md:grid md:grid-cols-[1fr_auto_1fr] md:items-center gap-3 md:gap-6"
        >
          <div className="self-start md:justify-self-start">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#07549E] whitespace-nowrap">
              <span className="w-7 h-[2px] bg-[#EBBC02] rounded-full shrink-0" />
              <GoogleIcon className="w-3.5 h-3.5" />
              Google Reviews
            </span>
          </div>
          <h2 className="text-center text-[30px] sm:text-[38px] md:text-[46px] tracking-[-0.025em] leading-[1.14]">
            <span className="block text-[#111315]">What Our Clients Say.</span>
            <span className="block heading-gradient-animated">Rated 5.0 Across 98 Reviews.</span>
          </h2>
          <div className="hidden md:block" aria-hidden="true" />
        </motion.div>

        {/* Dark Google Rating Summary Card */}
        <motion.div {...revealProps} className="max-w-[680px] mx-auto mb-10">
          <div className="relative overflow-hidden bg-[#0B1220] border border-white/10 shadow-[0_20px_50px_rgba(11,18,32,0.24)] rounded-[24px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            {/* Subtle ambient brand glow (zero-blur radial gradient) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(7,84,158,0.42) 0%, rgba(7,84,158,0) 70%)",
              }}
            />

            <div className="relative z-10 flex items-center gap-4">
              <div className="w-13 h-13 rounded-[18px] bg-white flex items-center justify-center shrink-0 shadow-sm">
                <GoogleIcon className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[28px] font-semibold tracking-[-0.03em] text-white leading-none tabular-nums-clean">
                    {data.rating.toFixed(1)}
                  </span>
                  <GoogleStarRow rating={data.rating} size="md" />
                </div>
                <p className="text-[13px] text-slate-300 mt-1 tabular-nums-clean">
                  Based on {data.user_ratings_total} Google Reviews
                </p>
              </div>
            </div>

            <div className="relative z-10 shrink-0">
              <BrandButton
                href={GOOGLE_WRITE_REVIEW_URL}
                variant="primary"
                size="sm"
              >
                <span>Write a Review</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </BrandButton>
            </div>
          </div>
        </motion.div>

        {/* Gently Curved Right-Scrolling Reviews Marquee */}
        <div
          className="reviews-marquee-wrap relative overflow-hidden py-6 -mx-5 px-5 md:mx-0 md:px-0"
          style={{ perspective: "1200px" }}
        >
          {/* Soft white edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

          <div className="reviews-marquee-right flex items-stretch gap-5 md:gap-6 w-max">
            {loopReviews.map((review, idx) => {
              const arc = arcStyles[idx % arcStyles.length];
              return (
                <article
                  key={`${review.author_name}-${idx}`}
                  className={`bg-white rounded-[10px] w-[300px] sm:w-[350px] lg:w-[376px] shrink-0 flex flex-col justify-between min-h-[256px] border border-[#E5E9F0] hover:border-[#07549E]/30 shadow-[0_4px_18px_rgba(17,19,21,0.035)] hover:shadow-[0_14px_32px_rgba(7,84,158,0.08)] transition-all duration-300 hover:rotate-0 hover:-translate-y-2 overflow-hidden ${arc}`}
                >
                  <div className="p-6 pb-5">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <GoogleStarRow rating={review.rating} size="sm" />
                        <span className="text-[12px] font-semibold text-[#525866] tabular-nums-clean">
                          {review.rating.toFixed(1)}
                        </span>
                      </div>
                      <GoogleIcon className="w-4.5 h-4.5" />
                    </div>

                    <p className="text-[14px] leading-[1.68] text-[#1F242D] line-clamp-5">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-6 py-4 bg-[#F8FAFC] border-t border-[#ECEFF4]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-[8px] bg-[#EAF2FF] text-[#07549E] flex items-center justify-center text-[12px] font-semibold shrink-0">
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* View All Link */}
        <div className="mt-4 flex items-center justify-center">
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
        </div>
      </div>
    </section>
  );
}
