"use client";

import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function TreatmentCard({ treatment, onSelectTreatment }) {
  const { lang, isRTL, t } = useLanguage();

  const title = treatment.title[lang] || treatment.title.en;
  const badge = treatment.badge[lang] || treatment.badge.en;
  const description = treatment.description[lang] || treatment.description.en;

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="group h-full bg-white dark:bg-[#0E2229] rounded-2xl p-4 sm:p-5 border border-[#EBF1F4] dark:border-[#163640] flex flex-col justify-between transition-all duration-300 ease-out hover:border-[#087E8B]/40 dark:hover:border-[#087E8B]/60 hover:shadow-[0_16px_36px_rgba(7,91,102,0.08)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.5)] hover:-translate-y-1.5">
      <div>
        {/* Landscape Image with Floating Badge */}
        <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#E0F8FF] dark:bg-[#11343E] border border-[#EBF1F4] dark:border-[#163640] mb-5">
          <Image
            src={treatment.image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Floating Category/Descriptor Badge */}
          <div className="absolute top-3 end-3 z-10">
            <span className="inline-block bg-white/95 dark:bg-[#071418]/95 backdrop-blur-xs text-[#18343B] dark:text-[#E8F4F7] text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full shadow-xs border border-white/60 dark:border-white/10 transition-transform duration-200 group-hover:scale-105">
              {badge}
            </span>
          </div>
        </div>

        {/* Treatment Title */}
        <h3 className="text-lg font-bold text-[#18343B] dark:text-[#E8F4F7] tracking-tight mb-2 group-hover:text-[#087E8B] dark:group-hover:text-[#79D4E2] transition-colors duration-200">
          {title}
        </h3>

        {/* Treatment Description */}
        <p className="text-xs sm:text-sm text-[#5B7279] dark:text-[#8EA9B1] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Learn More Action */}
      <button
        type="button"
        onClick={() => onSelectTreatment && onSelectTreatment(title)}
        className="mt-5 pt-3 border-t border-[#EBF1F4] dark:border-[#163640] flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#79D4E2] group-hover:text-[#075B66] dark:group-hover:text-[#96F0FF] transition-colors duration-200 self-start cursor-pointer active:scale-95"
      >
        <span>{t.common.learnMore}</span>
        <ArrowIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
      </button>
    </div>
  );
}
