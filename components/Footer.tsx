"use client";

import Link from "next/link";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

const socialStyles = {
  Instagram: {
    icon: FaInstagram,
    className:
      "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white",
  },
  Facebook: {
    icon: FaFacebookF,
    className: "bg-[#1877F2] text-white",
  },
  YouTube: {
    icon: FaYoutube,
    className: "bg-[#FF0000] text-white",
  },
  X: {
    icon: FaXTwitter,
    className: "bg-[#111315] text-white",
  },
} as const;

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E3E7EE]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-10 md:py-11">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Column 1: Logo & Address */}
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-block" aria-label="Sixth Sense Technologies">
              <Image
                src="/stitch/logo-full.png"
                alt="Sixth Sense Technologies"
                width={176}
                height={50}
                className="h-9 md:h-10 w-auto object-contain"
              />
            </Link>
            <div className="text-[13px] leading-[1.65] text-[#525866] max-w-sm space-y-1">
              <p>{BUSINESS_INFO.address.footerLine}</p>
              <p>Map Reference: Pulimoodu Jn, Thiruvananthapuram, Kerala.</p>
              <p className="font-medium text-[#111315] pt-1">
                Working Hours: {BUSINESS_INFO.workingHours}
              </p>
            </div>
          </div>

          {/* Column 2: All 8 Services in Compact 2-Column Grid */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[13px] font-semibold text-[#111315]">Services</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-2">
              {BUSINESS_INFO.serviceRoutes.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-[13px] text-[#525866] hover:text-[#07549E] transition-colors xl:whitespace-nowrap"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect & Socials */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-[13px] font-semibold text-[#111315]">Connect</h3>
            <div className="space-y-1.5 text-[13px] text-[#525866] tabular-nums-clean">
              <p>
                India Call &amp; WhatsApp:{" "}
                <a
                  href={BUSINESS_INFO.indiaPhone.telHref}
                  className="text-[#111315] font-medium hover:text-[#07549E] transition-colors"
                >
                  {BUSINESS_INFO.indiaPhone.display}
                </a>
              </p>
              <p>
                Gulf / Saudi (WhatsApp Only):{" "}
                <a
                  href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111315] font-medium hover:text-[#07549E] transition-colors"
                >
                  {BUSINESS_INFO.gulfWhatsApp.display}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#07549E] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              {BUSINESS_INFO.socialLinks.map((social) => {
                const style =
                  socialStyles[social.name as keyof typeof socialStyles];
                const Icon = style.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`w-9 h-9 rounded-full inline-flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200 ${style.className}`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Bar */}
        <div className="mt-8 pt-5 border-t border-[#E3E7EE]/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-[#525866]">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <span>Designed &amp; Developed by</span>
            <a
              href="https://nylex.online"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-[#111315] hover:text-[#07549E] transition-colors group"
            >
              <span className="underline decoration-[#E3E7EE] underline-offset-4 group-hover:decoration-[#07549E] transition-colors">
                Nylex
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#868E9C] group-hover:text-[#07549E] transition-colors" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
