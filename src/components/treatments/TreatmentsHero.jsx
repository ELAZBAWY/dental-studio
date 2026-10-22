"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function TreatmentsHero() {
  const { t } = useLanguage();
  const content = t.treatmentsPage;

  return (
    <section className="pt-10 pb-8 sm:pt-14 sm:pb-10 bg-[#F0FBFF]/50 dark:bg-[#0A1C22]/50 border-b border-[#EBF1F4] dark:border-[#163640] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F8FF] dark:bg-[#11343E] border border-[#D5F3FC] dark:border-[#1A4753] text-[#087E8B] dark:text-[#79D4E2] text-xs font-bold tracking-wider uppercase mb-5 animate-fade-in-up [animation-duration:400ms]">
          <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#79D4E2] animate-pulse" />
          {content.eyebrow}
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#18343B] dark:text-[#E8F4F7] tracking-[-0.03em] leading-[1.12] animate-fade-in-up [animation-duration:500ms] [animation-delay:100ms]">
          {content.title}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 text-base sm:text-lg text-[#5B7279] dark:text-[#8EA9B1] max-w-3xl leading-relaxed animate-fade-in-up [animation-duration:500ms] [animation-delay:200ms]">
          {content.subtitle}
        </p>

        {/* 3 Statistics Cards */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          {content.stats.map((stat, idx) => (
            <div
              key={idx}
              style={{ animationDelay: `${300 + idx * 100}ms` }}
              className="group bg-[#E0F8FF]/80 dark:bg-[#0E2730] rounded-2xl p-4 sm:p-5 border border-[#D5F3FC] dark:border-[#163640] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xs animate-fade-in-up"
            >
              <p className="text-2xl sm:text-3xl font-bold text-[#087E8B] dark:text-[#79D4E2] tracking-tight transition-transform duration-300 group-hover:scale-105">
                {stat.value}
              </p>
              <p className="text-[11px] font-bold tracking-wider uppercase text-[#5B7279] dark:text-[#8EA9B1] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
