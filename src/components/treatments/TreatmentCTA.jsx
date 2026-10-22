"use client";

import { Calendar, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { CLINIC_INFO } from "@/data/clinicInfo";

export default function TreatmentCTA({ onOpenBooking }) {
  const { t } = useLanguage();
  const cta = t.treatmentsPage.cta;

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFB] dark:bg-[#071418] transition-colors duration-200 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-scale" duration={650}>
          <div className="relative overflow-hidden rounded-3xl bg-[#087E8B] dark:bg-[#065A63] p-8 sm:p-12 lg:p-14 text-white shadow-[0_20px_50px_rgba(8,126,139,0.2)]">
            {/* Concentric Circular Vector Graphic Overlay on Side with slow rotation */}
            <div className="pointer-events-none absolute -right-24 rtl:-left-24 rtl:right-auto top-1/2 -translate-y-1/2 hidden md:block">
              <svg
                width="540"
                height="540"
                viewBox="0 0 540 540"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-25 animate-spin-slow"
              >
                <circle
                  cx="270"
                  cy="270"
                  r="70"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="120"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="170"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="220"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="270"
                  cy="270"
                  r="265"
                  stroke="white"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/20 text-white text-xs font-semibold tracking-wider uppercase mb-5">
                <span className="size-1.5 rounded-full bg-white animate-pulse" />
                {cta.eyebrow}
              </div>

              {/* Title */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.18]">
                {cta.title}
              </h2>

              {/* Description */}
              <p className="mt-4 text-white/85 text-sm sm:text-base leading-relaxed max-w-xl">
                {cta.description}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto bg-white hover:bg-[#F0FBFF] text-[#087E8B] font-semibold text-sm h-12 px-6 rounded-lg shadow-sm active:scale-[0.98] transition-all duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Calendar className="size-4" />
                  <span>{cta.bookBtn}</span>
                </Button>

                <a
                  href={`tel:${CLINIC_INFO.contact.phoneRaw}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium text-sm h-12 px-5 rounded-lg backdrop-blur-xs active:scale-[0.98] transition-all duration-200 cursor-pointer"
                >
                  <Phone className="size-4" />
                  <span dir="ltr">{CLINIC_INFO.contact.phone}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
