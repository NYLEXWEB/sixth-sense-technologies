"use client";

import { useState, useId } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";
import BrandButton from "@/components/BrandButton";

interface SiteVisitFormProps {
  defaultService?: string;
  submitLabel?: string;
  messagePlaceholder?: string;
  showServiceSelect?: boolean;
  compact?: boolean;
  rightMeta?: string;
}

export default function SiteVisitForm({
  defaultService = "CCTV Installation",
  submitLabel = "Book Free Site Visit",
  messagePlaceholder = "Property type, location, and requirements",
  showServiceSelect = true,
  compact = false,
  rightMeta = BUSINESS_INFO.email,
}: SiteVisitFormProps) {
  const uid = useId();
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    service: defaultService,
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const trimmed = {
      name: formState.name.trim(),
      phone: formState.phone.trim(),
      email: formState.email.trim(),
      service: formState.service.trim(),
      message: formState.message.trim(),
    };

    const whatsappMessage = [
      `*New Inquiry — ${BUSINESS_INFO.name}*`,
      "",
      `*Name:* ${trimmed.name}`,
      `*Phone:* ${trimmed.phone}`,
      `*Email:* ${trimmed.email}`,
      `*Service:* ${trimmed.service}`,
      "",
      `*Project Details:*`,
      trimmed.message,
    ].join("\n");

    const whatsappUrl = `${BUSINESS_INFO.indiaPhone.whatsappHref}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    setLastWhatsAppUrl(whatsappUrl);

    // Open WhatsApp synchronously inside the submit gesture so mobile/desktop browsers don't block it
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    // Log inquiry to the backend in the background without delaying WhatsApp redirect
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(trimmed),
      keepalive: true,
    }).catch(() => {
      // Backend logging failure should not block the WhatsApp inquiry
    });

    setStatus("success");
    setFormState({
      name: "",
      phone: "",
      email: "",
      service: defaultService,
      message: "",
    });
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="block text-[12px] font-medium text-[#111315] mb-1.5"
          >
            Name
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formState.name}
            onChange={(e) =>
              setFormState({ ...formState, name: e.target.value })
            }
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-[14px] bg-white border border-[#E3E7EE] text-[14px] text-[#111315] placeholder:text-[#868E9C] focus:outline-none focus:border-[#07549E] focus:ring-2 focus:ring-[#07549E]/15 transition-all"
          />
        </div>

        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="block text-[12px] font-medium text-[#111315] mb-1.5"
          >
            Phone Number
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={formState.phone}
            onChange={(e) =>
              setFormState({ ...formState, phone: e.target.value })
            }
            placeholder="+91 98XXX XXXXX"
            className="w-full px-4 py-3 rounded-[14px] bg-white border border-[#E3E7EE] text-[14px] text-[#111315] placeholder:text-[#868E9C] focus:outline-none focus:border-[#07549E] focus:ring-2 focus:ring-[#07549E]/15 transition-all tabular-nums-clean"
          />
        </div>
      </div>

      <div
        className={`grid grid-cols-1 ${
          showServiceSelect ? "sm:grid-cols-2" : ""
        } gap-4`}
      >
        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-[12px] font-medium text-[#111315] mb-1.5"
          >
            Email Address
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formState.email}
            onChange={(e) =>
              setFormState({ ...formState, email: e.target.value })
            }
            placeholder="you@domain.com"
            className="w-full px-4 py-3 rounded-[14px] bg-white border border-[#E3E7EE] text-[14px] text-[#111315] placeholder:text-[#868E9C] focus:outline-none focus:border-[#07549E] focus:ring-2 focus:ring-[#07549E]/15 transition-all"
          />
        </div>

        {showServiceSelect && (
          <div>
            <label
              htmlFor={`${uid}-service`}
              className="block text-[12px] font-medium text-[#111315] mb-1.5"
            >
              Service Selection
            </label>
            <div className="relative">
              <select
                id={`${uid}-service`}
                name="service"
                value={formState.service}
                onChange={(e) =>
                  setFormState({ ...formState, service: e.target.value })
                }
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-[14px] bg-white border border-[#E3E7EE] text-[14px] text-[#111315] focus:outline-none focus:border-[#07549E] focus:ring-2 focus:ring-[#07549E]/15 transition-all cursor-pointer"
              >
                {BUSINESS_INFO.serviceRoutes.map((service) => (
                  <option key={service.href} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#525866] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor={`${uid}-message`}
          className="block text-[12px] font-medium text-[#111315] mb-1.5"
        >
          Project Description
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          required
          rows={compact ? 3 : 4}
          value={formState.message}
          onChange={(e) =>
            setFormState({ ...formState, message: e.target.value })
          }
          placeholder={messagePlaceholder}
          className="w-full px-4 py-3 rounded-[14px] bg-white border border-[#E3E7EE] text-[14px] text-[#111315] placeholder:text-[#868E9C] focus:outline-none focus:border-[#07549E] focus:ring-2 focus:ring-[#07549E]/15 transition-all resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <BrandButton
          type="submit"
          disabled={isSubmitting}
          variant="primary"
        >
          {isSubmitting ? "Sending..." : submitLabel}
        </BrandButton>

        {rightMeta && (
          <span className="text-[12px] text-[#525866] hidden sm:inline">
            {rightMeta}
          </span>
        )}
      </div>

      {status === "success" && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-[#137333] pt-1">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Opening WhatsApp with your details filled in.</span>
          </span>
          {lastWhatsAppUrl && (
            <a
              href={lastWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 font-semibold hover:text-[#07549E]"
            >
              Open WhatsApp manually
            </a>
          )}
        </div>
      )}
      {status === "error" && (
        <p className="text-[13px] font-medium text-[#BA1A1A] pt-1">
          Could not submit right now. Please call or WhatsApp{" "}
          {BUSINESS_INFO.indiaPhone.display}.
        </p>
      )}
    </form>
  );
}
