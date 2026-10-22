"use client";

import { Clock, Scan, UserCheck } from "lucide-react";
import FeatureCard from "./FeatureCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [Clock, Scan, UserCheck];

export default function FeaturesSection() {
  const { t } = useLanguage();
  const features = t.home.features.map((feat, idx) => ({
    ...feat,
    icon: ICONS[idx] || Clock,
  }));

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFB] dark:bg-[#0B1519] transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <ScrollReveal key={idx} animation="fade-up" delay={idx * 120}>
              <FeatureCard {...feature} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
