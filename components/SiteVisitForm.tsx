"use client";

import { useState, useId } from "react";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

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
  submitLabel = "Request Free Site Visit",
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setStatus("success");
        setFormState({
          name: "",
          phone: "",
          email: "",
          service: defaultService,
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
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
        <button
          type="submit"
          disabled={isSubmitting}
          className="stitch-btn-primary inline-flex items-center justify-center px-7 py-3 rounded-full text-[13px] font-semibold cursor-pointer disabled:opacity-65 w-full sm:w-auto"
        >
          {isSubmitting ? "Sending..." : submitLabel}
        </button>

        {rightMeta && (
          <span className="text-[12px] text-[#525866] hidden sm:inline">
            {rightMeta}
          </span>
        )}
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2 text-[13px] font-medium text-[#137333] pt-1">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Request received. Our team will contact you shortly.</span>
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
