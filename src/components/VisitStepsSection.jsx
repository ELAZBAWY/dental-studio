"use client";

import { Clock, Search, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

const FOOTER_ICONS = [Clock, Search, Sparkles];

export default function VisitStepsSection({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFB] dark:bg-[#0B1519] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#38C6D6] mb-3">
              <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6]" />
              {t.home.journeyEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
              {t.home.journeyTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
              {t.home.journeySubtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.home.steps.map((step, idx) => {
            const FooterIcon = FOOTER_ICONS[idx] || Sparkles;
            const isFirst = idx === 0;

            return (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 120}>
                <div
                  onClick={onOpenBooking}
                  className="group h-full cursor-pointer bg-white dark:bg-[#132228] rounded-2xl p-8 text-center flex flex-col items-center justify-between border border-[#EBF1F4] dark:border-[#223640] shadow-[0_4px_20px_rgba(7,91,102,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:border-[#087E8B]/40 dark:hover:border-[#38C6D6]/50 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(7,91,102,0.08)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.5)] active:scale-[0.98] transition-all duration-300 ease-out"
                >
                  <div className="flex flex-col items-center w-full">
                    {/* Step Number Circle */}
                    <div
                      className={`size-12 rounded-full flex items-center justify-center font-bold text-sm mb-5 transition-transform duration-300 ease-out group-hover:scale-110 ${
                        isFirst
                          ? "bg-[#087E8B] text-white shadow-sm"
                          : "bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#A8EBF7] dark:border-[#087E8B]/40 text-[#087E8B] dark:text-[#38C6D6]"
                      }`}
                    >
                      {step.number}
                    </div>

                    <h3 className="text-lg font-bold text-[#18343B] dark:text-white tracking-tight mb-2.5 group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6] transition-colors duration-200">
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EBF1F4] dark:border-[#223640] w-full flex items-center justify-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6]">
                    <FooterIcon className="size-3.5 transition-transform duration-200 group-hover:scale-110" />
                    <span>{step.footer}</span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
