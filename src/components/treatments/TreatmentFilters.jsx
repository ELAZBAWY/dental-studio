"use client";

import { CATEGORIES } from "@/data/treatmentsData";
import { useLanguage } from "@/context/LanguageContext";

export default function TreatmentFilters({
  activeCategoryIndex,
  onSelectCategoryIndex,
}) {
  const { lang } = useLanguage();
  const categories = CATEGORIES[lang] || CATEGORIES.en;

  return (
    <div className="w-full overflow-x-auto pb-2 pt-2 scrollbar-none">
      <div className="flex items-center gap-2 sm:gap-2.5 min-w-max">
        {categories.map((category, index) => {
          const isActive = activeCategoryIndex === index;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelectCategoryIndex(index)}
              className={`px-4 py-2 rounded-full text-xs transition-all duration-200 cursor-pointer active:scale-95 ${
                isActive
                  ? "bg-[#087E8B] text-white font-semibold shadow-xs scale-100"
                  : "bg-white text-[#18343B] dark:bg-[#0E2229] dark:text-[#E8F4F7] border border-[#E2E8F0] dark:border-[#163640] hover:border-[#087E8B]/40 hover:bg-[#F0FBFF] dark:hover:bg-[#133A44] font-medium"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
