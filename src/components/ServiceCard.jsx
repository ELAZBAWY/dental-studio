"use client";

import { ArrowRight, ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  onSelectService,
}) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="group h-full bg-white dark:bg-[#132228] rounded-2xl p-7 sm:p-8 border border-[#EBF1F4] dark:border-[#223640] flex flex-col justify-between transition-all duration-300 ease-out hover:border-[#087E8B]/40 dark:hover:border-[#38C6D6]/50 hover:shadow-[0_16px_36px_rgba(7,91,102,0.08)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.5)] hover:-translate-y-1.5">
      <div>
        <div className="size-11 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] mb-5 transition-transform duration-300 ease-out group-hover:scale-110">
          <Icon className="size-5" />
        </div>
        <h3 className="text-lg font-bold text-[#18343B] dark:text-white tracking-tight mb-2.5 group-hover:text-[#087E8B] dark:group-hover:text-[#38C6D6] transition-colors duration-200">
          {title}
        </h3>
        <p className="text-sm text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
          {description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onSelectService && onSelectService(title)}
        className="mt-6 pt-4 flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6] group-hover:text-[#075B66] dark:group-hover:text-[#4de0f0] transition-colors duration-200 self-start cursor-pointer active:scale-95"
      >
        <span>{t.common.learnMore}</span>
        <ArrowIcon className={`size-3.5 transition-transform duration-200 ${isRTL ? "group-hover:-translate-x-1.5" : "group-hover:translate-x-1.5"}`} />
      </button>
    </div>
  );
}
