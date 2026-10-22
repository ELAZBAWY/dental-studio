"use client";

import Image from "next/image";
import {
  Award,
  Shield,
  Receipt,
  HeartHandshake,
  ArrowUpRight,
  ArrowUpLeft,
} from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function DoctorProfileSection({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();
  const ArrowIcon = isRTL ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-white dark:bg-[#0E1A1F] border-y border-[#EBF1F4] dark:border-[#182830] transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Doctor Portrait with Floating Credential Badge */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal animation="fade-scale" duration={700}>
              <div className="relative mx-auto max-w-[460px] lg:max-w-none group">
                {/* Doctor Image Container */}
                <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_16px_36px_rgba(7,91,102,0.06)] dark:shadow-[0_16px_36px_rgba(0,0,0,0.5)] border border-[#EBF1F4] dark:border-[#1E3038] bg-[#E0F8FF] dark:bg-[#132228]">
                  <Image
                    src="/images/doctor-elena-vance1.jpg"
                    alt="Dr. Elena Vance, DDS - Lead Dental Practitioner"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Floating Credential Card at Bottom of Photo */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 dark:bg-[#132228]/95 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-[#EBF1F4] dark:border-[#243942] flex items-center justify-between transition-transform duration-300 hover:scale-[1.02]">
                    <div>
                      <h4 className="text-xs font-bold text-[#18343B] dark:text-white">
                        {t.home.doctorName}
                      </h4>
                      <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-0.5">
                        {t.home.doctorCredentials}
                      </p>
                    </div>
                    <div className="size-8 rounded-lg bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 ml-3">
                      <Award className="size-4" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Bio & Practice Philosophy */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <ScrollReveal animation="fade-up" delay={150}>
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E0F8FF] dark:bg-[#087E8B]/20 border border-[#D5F3FC] dark:border-[#087E8B]/40 text-[#087E8B] dark:text-[#38C6D6] text-xs font-bold tracking-wider uppercase mb-4">
                <span className="size-1.5 rounded-full bg-[#087E8B] dark:bg-[#38C6D6]" />
                {t.home.doctorBadge}
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
                {t.home.doctorName}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-[#087E8B] dark:text-[#38C6D6] mt-1.5">
                {t.home.doctorRole}
              </p>

              {/* Biography paragraphs */}
              <p className="mt-5 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                {t.home.doctorBio1}
              </p>

              <p className="mt-3.5 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                {t.home.doctorBio2}
              </p>

              {/* 3 Mini Feature Tiles in Row */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
                <div className="group bg-[#E0F8FF]/80 dark:bg-[#132228]/80 hover:bg-[#E0F8FF] dark:hover:bg-[#182C34] rounded-xl p-3.5 border border-[#D5F3FC] dark:border-[#223640] transition-all duration-300 hover:-translate-y-1 hover:shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#18343B] dark:text-white">
                    <Shield className="size-3.5 text-[#087E8B] dark:text-[#38C6D6] group-hover:scale-110 transition-transform duration-200" />
                    <span>{t.home.doctorItem1Title}</span>
                  </div>
                  <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-1 leading-snug">
                    {t.home.doctorItem1Sub}
                  </p>
                </div>

                <div className="group bg-[#E0F8FF]/80 dark:bg-[#132228]/80 hover:bg-[#E0F8FF] dark:hover:bg-[#182C34] rounded-xl p-3.5 border border-[#D5F3FC] dark:border-[#223640] transition-all duration-300 hover:-translate-y-1 hover:shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#18343B] dark:text-white">
                    <Receipt className="size-3.5 text-[#087E8B] dark:text-[#38C6D6] group-hover:scale-110 transition-transform duration-200" />
                    <span>{t.home.doctorItem2Title}</span>
                  </div>
                  <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-1 leading-snug">
                    {t.home.doctorItem2Sub}
                  </p>
                </div>

                <div className="group bg-[#E0F8FF]/80 dark:bg-[#132228]/80 hover:bg-[#E0F8FF] dark:hover:bg-[#182C34] rounded-xl p-3.5 border border-[#D5F3FC] dark:border-[#223640] transition-all duration-300 hover:-translate-y-1 hover:shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#18343B] dark:text-white">
                    <HeartHandshake className="size-3.5 text-[#087E8B] dark:text-[#38C6D6] group-hover:scale-110 transition-transform duration-200" />
                    <span>{t.home.doctorItem3Title}</span>
                  </div>
                  <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-1 leading-snug">
                    {t.home.doctorItem3Sub}
                  </p>
                </div>
              </div>

              {/* Bio Link */}
              <button
                type="button"
                onClick={onOpenBooking}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6] hover:text-[#075B66] dark:hover:text-[#4de0f0] transition-colors duration-200 cursor-pointer active:scale-95"
              >
                <span>{t.home.doctorLink}</span>
                <ArrowIcon className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
