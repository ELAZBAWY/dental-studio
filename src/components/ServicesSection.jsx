"use client";

import {
  Sparkles,
  Wand2,
  Sun,
  ShieldCheck,
  Compass,
  Shield,
} from "lucide-react";
import ServiceCard from "./ServiceCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { TREATMENTS } from "@/data/treatmentsData";

const ICONS = [Sparkles, Wand2, Sun, ShieldCheck, Compass, Shield];

export default function ServicesSection({ onOpenBooking }) {
  const { t, lang } = useLanguage();

  return (
    <section
      id="treatments"
      className="py-16 sm:py-24 bg-[#F8FAFB] dark:bg-[#0B1519] border-t border-[#EBF1F4] dark:border-[#182830] transition-colors duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="fade-up">
          <div className="max-w-2xl mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#087E8B] dark:text-[#38C6D6] mb-3">
              <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6]" />
              {t.home.servicesEyebrow}
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
              {t.home.servicesTitle}
            </h2>
            <p className="mt-3 text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
              {t.home.servicesSubtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Services 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TREATMENTS.map((treatment, idx) => {
            const title = treatment.title[lang] || treatment.title.en;
            const description = treatment.description[lang] || treatment.description.en;
            return (
              <ScrollReveal key={treatment.id} animation="fade-up" delay={idx * 80}>
                <ServiceCard
                  icon={ICONS[idx] || Sparkles}
                  title={title}
                  description={description}
                  onSelectService={() => onOpenBooking(title)}
                />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
