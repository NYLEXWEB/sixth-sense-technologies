"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, Mail, MapPin, ArrowRight } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import SiteVisitForm from "@/components/SiteVisitForm";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export default function StitchContactPage() {
  return (
    <main className="flex-1 w-full bg-white pt-28 md:pt-36 pb-20 md:pb-24 px-5 md:px-8">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeCurve }}
          className="max-w-[680px] mb-12 md:mb-14"
        >
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#EAF2FF] text-[#07549E] text-[12px] font-semibold mb-5">
            FREE Site Visit &amp; Quotation
          </span>
          <h1 className="text-[36px] sm:text-[48px] md:text-[54px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111315]">
            Speak with our engineering team.
          </h1>
          <p className="mt-4 text-[15px] md:text-[17px] leading-[1.6] text-[#525866]">
            Book a FREE Site Visit &amp; Quotation in Thiruvananthapuram or connect with our Gulf desk on WhatsApp. Open {BUSINESS_INFO.workingHours}.
          </p>
        </motion.div>

        {/* Two-column layout matching Stitch Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Contact Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href={BUSINESS_INFO.indiaPhone.telHref}
              className="group flex items-center justify-between gap-4 bg-[#F5F7FA] hover:bg-[#ECEFF4] rounded-[20px] px-6 py-5 transition-colors"
            >
              <div>
                <span className="block text-[12px] text-[#525866]">
                  Call Now (India)
                </span>
                <span className="block text-[17px] font-semibold text-[#111315] tabular-nums-clean mt-1">
                  {BUSINESS_INFO.indiaPhone.display}
                </span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#07549E] shrink-0 shadow-xs">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#EBBC02]/20 border border-[#EBBC02]/55 text-[#A87600] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#111315] group-hover:translate-x-1"
                >
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            <a
              href={BUSINESS_INFO.indiaPhone.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 bg-[#F5F7FA] hover:bg-[#ECEFF4] rounded-[20px] px-6 py-5 transition-colors"
            >
              <div>
                <span className="block text-[12px] text-[#525866]">
                  WhatsApp Us (India)
                </span>
                <span className="block text-[17px] font-semibold text-[#111315] tabular-nums-clean mt-1">
                  {BUSINESS_INFO.indiaPhone.display}
                </span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#07549E] shrink-0 shadow-xs">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#EBBC02]/20 border border-[#EBBC02]/55 text-[#A87600] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#111315] group-hover:translate-x-1"
                >
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            <a
              href={BUSINESS_INFO.gulfWhatsApp.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 bg-[#F5F7FA] hover:bg-[#ECEFF4] rounded-[20px] px-6 py-5 transition-colors"
            >
              <div>
                <span className="block text-[12px] text-[#525866]">
                  Gulf / Saudi · WhatsApp Only
                </span>
                <span className="block text-[17px] font-semibold text-[#111315] tabular-nums-clean mt-1">
                  {BUSINESS_INFO.gulfWhatsApp.display}
                </span>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#07549E] shrink-0 shadow-xs">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <span
                  aria-hidden="true"
                  className="w-7 h-7 rounded-full bg-[#EBBC02]/20 border border-[#EBBC02]/55 text-[#A87600] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[#EBBC02] group-hover:text-[#111315] group-hover:translate-x-1"
                >
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.25] transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>

            <a
              href={`mailto:${BUSINESS_INFO.email}`}
              className="flex items-center justify-between gap-4 bg-[#F5F7FA] hover:bg-[#ECEFF4] rounded-[20px] px-6 py-5 transition-colors"
            >
              <div>
                <span className="block text-[12px] text-[#525866]">Email</span>
                <span className="block text-[16px] font-semibold text-[#111315] mt-1">
                  {BUSINESS_INFO.email}
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#07549E] shrink-0 shadow-xs">
                <Mail className="w-4.5 h-4.5" />
              </div>
            </a>

            <div className="bg-[#F5F7FA] rounded-[20px] p-6 space-y-2.5">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#07549E]">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Office Address &amp; Map Reference</span>
              </div>
              <p className="text-[14px] leading-[1.6] text-[#111315]">
                Gandari Amman Kovil Road, Statue, Pulimood, Thiruvananthapuram, Kerala – 695001.
              </p>
              <p className="text-[13px] text-[#525866]">
                Location Map Reference: Pulimoodu Jn, Thiruvananthapuram, Kerala
              </p>
              <p className="text-[13px] font-semibold text-[#111315] pt-1">
                Working Hours: {BUSINESS_INFO.workingHours}
              </p>
              <div className="flex flex-wrap gap-4 pt-3 border-t border-[#E3E7EE]">
                {BUSINESS_INFO.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-semibold text-[#111315] hover:text-[#07549E] transition-colors"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form Card + Preserved Map */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#F5F7FA] rounded-[24px] p-6 md:p-9">
              <h2 className="text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] text-[#111315] mb-6">
                Book a FREE Site Visit &amp; Quotation
              </h2>
              <SiteVisitForm
                defaultService="CCTV Installation"
                submitLabel="Book Free Site Visit"
                messagePlaceholder="Property type, location (e.g. Statue, Pattom, Kowdiar, Kazhakkoottam), and requirements"
                rightMeta="15 Years · 1000+ Customers"
              />
            </div>

            <div className="rounded-[24px] overflow-hidden border border-[#E3E7EE] aspect-[16/9] bg-[#F5F7FA]">
              <iframe
                title="Sixth Sense Technologies Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3946.0648439401735!2d76.9439603758804!3d8.493188591548173!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05b38a4b26059d%3A0xa6c9171f28b49e3c!2sPulimoodu%20Jn%2C%20Thiruvananthapuram%2C%20Kerala!5e0!3m2!1sen!2sin!4v1716912345678!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
