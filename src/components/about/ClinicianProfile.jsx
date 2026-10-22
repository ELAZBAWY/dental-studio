"use client";

import Image from "next/image";
import { Shield, FileCheck, Sparkles } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function ClinicianProfile() {
  const { t } = useLanguage();

  const credentials = [
    {
      icon: Shield,
      title: t.aboutPage.doctor.cred1Title,
      text: t.aboutPage.doctor.cred1Text,
    },
    {
      icon: FileCheck,
      title: t.aboutPage.doctor.cred2Title,
      text: t.aboutPage.doctor.cred2Text,
    },
    {
      icon: Sparkles,
      title: t.aboutPage.doctor.cred3Title,
      text: t.aboutPage.doctor.cred3Text,
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#F8FAFB] dark:bg-[#0B1519] transition-colors duration-300 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-[#132228] rounded-3xl p-8 sm:p-12 border border-[#EBF1F4] dark:border-[#223640] shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Doctor Portrait + Credential Strip */}
            <div className="lg:col-span-5 flex flex-col">
              <ScrollReveal animation="fade-scale">
                <div className="group relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#E0F8FF] dark:bg-[#0E1A1F] border border-[#EBF1F4] dark:border-[#223640]">
                  <Image
                    src="/images/doctor-elena-vance1.jpg"
                    alt="Dr. Elena Vance, DDS - Lead Dental Practitioner"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Credential Strip */}
                <div className="mt-3.5 bg-[#E0F8FF] dark:bg-[#087E8B]/20 rounded-xl px-4 py-3 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-between text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6] transition-transform duration-300 hover:scale-[1.01]">
                  <span>{t.aboutPage.doctor.school}</span>
                  <span>{t.aboutPage.doctor.ada}</span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Bio & Practice Philosophy */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <ScrollReveal animation="fade-up" delay={150}>
                <span className="text-xs font-bold tracking-wider uppercase text-[#087E8B] dark:text-[#38C6D6] mb-2.5">
                  {t.aboutPage.doctor.eyebrow}
                </span>

                <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
                  {t.aboutPage.doctor.name}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#087E8B] dark:text-[#38C6D6] mt-1.5">
                  {t.aboutPage.doctor.role}
                </p>

                <p className="mt-4 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                  {t.aboutPage.doctor.bio1}
                </p>

                <p className="mt-3.5 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                  {t.aboutPage.doctor.bio2}
                </p>

                {/* 3 Information Cards */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
                  {credentials.map((cred, idx) => {
                    const Icon = cred.icon;
                    return (
                      <div
                        key={idx}
                        className="group bg-[#E0F8FF]/80 dark:bg-[#0E1A1F] hover:bg-[#E0F8FF] dark:hover:bg-[#15272F] rounded-xl p-3.5 border border-[#D5F3FC] dark:border-[#223640] transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xs"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-[#18343B] dark:text-white">
                          <Icon className="size-3.5 text-[#087E8B] dark:text-[#38C6D6] transition-transform duration-200 group-hover:scale-110" />
                          <span>{cred.title}</span>
                        </div>
                        <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-1 leading-snug">
                          {cred.text}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
