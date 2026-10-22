"use client";

import { Clock, HeartPulse, Scan } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function LumiMethodSection() {
  const { t } = useLanguage();
  const method = t.treatmentsPage.lumiMethod;

  const icons = [Clock, HeartPulse, Scan];

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFB] dark:bg-[#071418] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#0E2229] rounded-3xl p-8 sm:p-12 lg:p-14 border border-[#EBF1F4] dark:border-[#163640] shadow-[0_8px_30px_rgba(7,91,102,0.03)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Heading and Narrative */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <ScrollReveal animation="fade-up">
                <span className="text-xs font-bold tracking-wider uppercase text-[#087E8B] dark:text-[#79D4E2] mb-2.5">
                  {method.eyebrow}
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-[#E8F4F7] tracking-tight leading-[1.2]">
                  {method.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#5B7279] dark:text-[#8EA9B1] leading-relaxed">
                  {method.description}
                </p>
              </ScrollReveal>
            </div>

            {/* Right Column: 3 Light-Blue Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {method.cards.map((item, idx) => {
                const Icon = icons[idx] || Clock;
                return (
                  <ScrollReveal key={idx} animation="fade-up" delay={idx * 110}>
                    <div className="group h-full bg-[#E0F8FF]/80 dark:bg-[#122C35] hover:bg-[#E0F8FF] dark:hover:bg-[#183B47] rounded-2xl p-5 border border-[#D5F3FC] dark:border-[#1A4753] flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xs">
                      <div>
                        <div className="size-10 rounded-xl bg-white dark:bg-[#0E2229] shadow-xs border border-[#D5F3FC] dark:border-[#1A4753] flex items-center justify-center text-[#087E8B] dark:text-[#79D4E2] mb-4 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="size-4" />
                        </div>
                        <h3 className="font-bold text-sm text-[#18343B] dark:text-[#E8F4F7] leading-snug mb-2 group-hover:text-[#087E8B] dark:group-hover:text-[#79D4E2] transition-colors duration-200">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#5B7279] dark:text-[#8EA9B1] leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
