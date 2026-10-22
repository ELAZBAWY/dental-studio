"use client";

import { Heart, UserCheck, Cpu, ArrowRight, ArrowLeft } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Heart, UserCheck, Cpu];

export default function PracticePhilosophy({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="py-16 sm:py-20 bg-[#F8FAFB] dark:bg-[#0B1519] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#38C6D6] mb-3">
              <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6]" />
              {t.aboutPage.philosophy.eyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
              {t.aboutPage.philosophy.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
              {t.aboutPage.philosophy.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.aboutPage.philosophy.cards.map((item, idx) => {
            const Icon = ICONS[idx] || Heart;
            return (
              <ScrollReveal key={idx} animation="fade-up" delay={idx * 110}>
                <div className="group h-full bg-white dark:bg-[#132228] rounded-2xl p-7 sm:p-8 border border-[#EBF1F4] dark:border-[#223640] flex flex-col justify-between transition-all duration-300 ease-out hover:border-[#087E8B]/40 dark:hover:border-[#38C6D6]/50 hover:shadow-[0_16px_36px_rgba(7,91,102,0.08)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.5)] hover:-translate-y-1.5">
                  <div>
                    <div className="size-11 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] mb-5 transition-transform duration-300 ease-out group-hover:scale-110">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#18343B] dark:text-white tracking-tight mb-3 group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6] transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenBooking}
                    className="mt-6 pt-4 border-t border-[#EBF1F4] dark:border-[#223640] flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6] group-hover:text-[#075B66] dark:group-hover:text-[#4de0f0] transition-colors duration-200 self-start cursor-pointer active:scale-95"
                  >
                    <span>{item.linkText}</span>
                    <ArrowIcon className={`size-3.5 transition-transform duration-200 ${isRTL ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"}`} />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
