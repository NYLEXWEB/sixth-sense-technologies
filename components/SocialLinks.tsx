"use client";

import { FaInstagram, FaFacebookF, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { BUSINESS_INFO } from "@/data/business";

const socialIconMap = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  YouTube: FaYoutube,
  X: FaXTwitter,
} as const;

interface SocialLinksProps {
  className?: string;
  showLabels?: boolean;
}

export default function SocialLinks({
  className = "",
  showLabels = false,
}: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {BUSINESS_INFO.socialLinks.map((social) => {
        const Icon =
          socialIconMap[social.name as keyof typeof socialIconMap] ?? FaInstagram;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className={
              showLabels
                ? "font-contact inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-border-light text-xs font-semibold text-text-dark hover:text-primary hover:border-primary/40 transition-all shadow-sm"
                : "w-8 h-8 rounded-full bg-white border border-border-light flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all shadow-sm"
            }
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
            {showLabels && <span>{social.name}</span>}
          </a>
        );
      })}
    </div>
  );
}
