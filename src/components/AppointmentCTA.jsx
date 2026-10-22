"use client";

import { Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function AppointmentCTA({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFB] dark:bg-[#0B1519] transition-colors duration-300 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="fade-scale" duration={650}>
          <div className="relative overflow-hidden rounded-3xl bg-[#087E8B] dark:bg-[#064e57] p-8 sm:p-12 lg:p-16 text-white shadow-[0_20px_50px_rgba(8,126,139,0.25)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            {/* Concentric Circular Vector Graphic Overlay with slow gentle rotation */}
            <div
              className={`pointer-events-none absolute ${
                isRTL ? "-left-20" : "-right-20"
              } top-1/2 -translate-y-1/2 hidden md:block`}
            >
              <svg
                width="560"
                height="560"
                viewBox="0 0 560 560"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="opacity-25 animate-spin-slow"
              >
                <circle
                  cx="280"
                  cy="280"
                  r="70"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="120"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="170"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="220"
                  stroke="white"
                  strokeWidth="1.5"
                />
                <circle
                  cx="280"
                  cy="280"
                  r="270"
                  stroke="white"
                  strokeWidth="1.5"
                />
              </svg>
            </div>

            <div className="relative z-10 max-w-2xl">
              {/* Status Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-white text-xs font-semibold tracking-wider uppercase mb-6">
                <span className="size-1.5 rounded-full bg-white animate-pulse" />
                {t.home.ctaBadge}
              </div>

              {/* Headline */}
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.2] break-words">
                {t.home.ctaTitle}
              </h2>

              {/* Subtitle */}
              <p className="mt-4 text-white/85 text-sm sm:text-base leading-relaxed max-w-xl">
                {t.home.ctaSubtitle}
              </p>

              {/* CTA Buttons Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto bg-white hover:bg-[#F0FBFF] text-[#087E8B] font-semibold text-sm h-12 px-6 rounded-lg shadow-sm active:scale-[0.98] transition-all duration-200"
                >
                  {t.home.ctaPrimaryBtn}
                </Button>
                <a
                  href="tel:4158903344"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-medium text-sm h-12 px-5 rounded-lg backdrop-blur-xs active:scale-[0.98] transition-all duration-200"
                >
                  <Phone className="size-4 shrink-0 transition-transform duration-200 hover:scale-110" />
                  <span>{isRTL ? "اتصل بنا:" : "Contact Us:"}</span>
                  <span dir="ltr" className="font-semibold">
                    (415) 890-3344
                  </span>
                </a>
              </div>

              {/* Studio Address & Schedule Bar */}
              <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <MapPin className="size-4 text-white/70 shrink-0" />
                  <span>{t.home.ctaAddress || t.common.addressStreet}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="size-4 text-white/70 shrink-0" />
                  <span>{t.home.ctaHours || (isRTL ? "الإثنين - الجمعة: 8 ص - 6 م" : "Mon–Fri 8am–6pm")}</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
