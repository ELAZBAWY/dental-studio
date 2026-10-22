"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowDownLeft,
  Sparkles,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowDownLeft : ArrowDownRight;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F0FBFF] via-[#F8FAFB] to-[#F8FAFB] dark:from-[#0E1A1F] dark:via-[#0B1519] dark:to-[#0B1519] pt-8 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#EBF1F4] dark:border-[#182830] transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start w-full z-10">
            {/* Architectural Dentistry Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F8FF] dark:bg-[#087E8B]/20 border border-[#D5F3FC] dark:border-[#087E8B]/40 text-[#087E8B] dark:text-[#38C6D6] text-xs font-bold tracking-wider uppercase mb-6 animate-fade-in-up [animation-duration:400ms]">
              <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6] animate-pulse" />
              {t.home.heroTag}
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem] font-bold text-[#18343B] dark:text-white leading-[1.15] tracking-[-0.03em] break-words animate-fade-in-up [animation-duration:500ms] [animation-delay:100ms]">
              {t.home.heroTitle1}
              <br />
              {t.home.heroTitle2}{" "}
              <span className="text-[#087E8B] dark:text-[#38C6D6] font-extrabold">
                {t.home.heroTitle3}
              </span>
              <br />
              <span className="text-[#087E8B] dark:text-[#38C6D6] font-extrabold">
                {t.home.heroTitle4}
              </span>
            </h1>

            {/* Paragraph Subtitle */}
            <p className="mt-5 text-[#5B7279] dark:text-[#9FB1B8] text-base sm:text-lg leading-relaxed max-w-lg animate-fade-in-up [animation-duration:500ms] [animation-delay:200ms]">
              {t.home.heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 w-full sm:w-auto animate-fade-in-up [animation-duration:500ms] [animation-delay:300ms]">
              <Button
                onClick={onOpenBooking}
                className="w-full sm:w-auto bg-[#087E8B] hover:bg-[#075B66] dark:bg-[#087E8B] dark:hover:bg-[#0aa1b3] text-white font-semibold text-sm h-12 px-6 rounded-lg shadow-sm active:scale-[0.98] transition-all duration-200"
              >
                {t.home.bookCta}
              </Button>
              <Link
                href="#treatments"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-[#132228] hover:bg-[#F0FBFF] dark:hover:bg-[#182C34] hover:border-[#087E8B] dark:hover:border-[#38C6D6] text-[#18343B] dark:text-[#E6F1F4] hover:text-[#087E8B] dark:hover:text-[#38C6D6] border border-[#E2E8F0] dark:border-[#223640] font-medium text-sm h-12 px-5 rounded-lg active:scale-[0.98] transition-all duration-200"
              >
                <span>{t.home.exploreTreatments}</span>
                <ArrowIcon className={`size-4 text-[#5B7279] dark:text-[#9FB1B8] group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6] transition-transform duration-200 ${isRTL ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
              </Link>
            </div>

            {/* Key Clinical Features Row */}
            <div className="mt-8 pt-6 border-t border-[#EBF1F4] dark:border-[#1E3038] w-full flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-[#5B7279] dark:text-[#9FB1B8] font-medium animate-fade-in-up [animation-duration:500ms] [animation-delay:400ms]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#087E8B] dark:text-[#38C6D6]" />
                <span>{t.home.feature1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[#087E8B] dark:text-[#38C6D6]" />
                <span>{t.home.feature2}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image with Floating Cards */}
          <div className="lg:col-span-6 xl:col-span-6 relative mt-4 lg:mt-0 animate-fade-in [animation-duration:600ms] [animation-delay:150ms]">
            <div className="relative mx-auto max-w-[540px] lg:max-w-none">
              {/* Floating Card 1: Top (Left in LTR, Right in RTL) */}
              <div
                className={`absolute top-3 ${
                  isRTL
                    ? "right-3 sm:-top-5 sm:-right-5 lg:-right-6"
                    : "left-3 sm:-top-5 sm:-left-5 lg:-left-6"
                } z-20 animate-fade-in-up [animation-duration:500ms] [animation-delay:350ms]`}
              >
                <div className="animate-float-1 bg-white/95 dark:bg-[#132228]/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-[0_12px_28px_rgba(7,91,102,0.08)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.5)] border border-[#EBF1F4] dark:border-[#243942] flex items-center gap-3 transition-transform hover:scale-[1.02]">
                  <div className="size-9 sm:size-10 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0">
                    <Building2 className="size-4 sm:size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#18343B] dark:text-white">
                      {t.home.card1Title}
                    </p>
                    <p className="text-[11px] font-medium text-[#5B7279] dark:text-[#9FB1B8]">
                      {t.home.card1Sub}
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Image Frame */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-[0_20px_40px_rgba(7,91,102,0.06)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.4)] border border-[#EBF1F4] dark:border-[#1E3038] bg-[#E0F8FF] dark:bg-[#132228] group">
                <Image
                  src="/images/hero-patient1.jpg"
                  alt="Smiling patient sitting in contemporary dental studio lounge"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Floating Card 2: Bottom (Right in LTR, Left in RTL) */}
              <div
                className={`absolute bottom-3 ${
                  isRTL
                    ? "left-3 sm:-bottom-5 sm:-left-5 lg:-left-6"
                    : "right-3 sm:-bottom-5 sm:-right-5 lg:-right-6"
                } z-20 animate-fade-in-up [animation-duration:500ms] [animation-delay:500ms]`}
              >
                <div className="animate-float-2 bg-white/95 dark:bg-[#132228]/95 backdrop-blur-md rounded-2xl p-3 sm:p-4 shadow-[0_12px_28px_rgba(7,91,102,0.08)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.5)] border border-[#EBF1F4] dark:border-[#243942] flex items-center gap-3 transition-transform hover:scale-[1.02]">
                  <div className="size-9 sm:size-10 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0">
                    <Sparkles className="size-4 sm:size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#18343B] dark:text-white">
                      {t.home.card2Title}
                    </p>
                    <p className="text-[11px] font-medium text-[#5B7279] dark:text-[#9FB1B8]">
                      {t.home.card2Sub}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
