"use client";

import { Award, Clock, Cpu } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Award, Clock, Cpu];

export default function AboutHero() {
  const { t } = useLanguage();

  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-12 bg-[#F0FBFF]/50 dark:bg-[#0E1A1F] border-b border-[#EBF1F4] dark:border-[#182830] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F8FF] dark:bg-[#087E8B]/20 border border-[#D5F3FC] dark:border-[#087E8B]/40 text-[#087E8B] dark:text-[#38C6D6] text-xs font-bold tracking-wider uppercase mb-5 animate-fade-in-up [animation-duration:400ms]">
          <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6] animate-pulse" />
          {t.aboutPage.heroEyebrow}
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#18343B] dark:text-white tracking-[-0.03em] leading-[1.12] animate-fade-in-up [animation-duration:500ms] [animation-delay:100ms]">
          {t.aboutPage.heroTitle1}
          <br />
          {t.aboutPage.heroTitle2}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base sm:text-lg text-[#5B7279] dark:text-[#9FB1B8] max-w-3xl leading-relaxed animate-fade-in-up [animation-duration:500ms] [animation-delay:200ms]">
          {t.aboutPage.heroSubtitle}
        </p>

        {/* 3 Horizontal Cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.aboutPage.highlights.map((item, idx) => {
            const Icon = ICONS[idx] || Award;
            return (
              <div
                key={idx}
                style={{ animationDelay: `${300 + idx * 100}ms` }}
                className="group bg-white dark:bg-[#132228] rounded-2xl p-5 border border-[#EBF1F4] dark:border-[#223640] shadow-xs flex items-center gap-4 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-sm animate-fade-in-up"
              >
                <div className="size-12 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#18343B] dark:text-white tracking-tight group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6] transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5B7279] dark:text-[#9FB1B8] leading-snug mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
