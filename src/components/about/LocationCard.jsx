"use client";

import { ExternalLink, AlertCircle } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicInfo";
import { useLanguage } from "@/context/LanguageContext";

export default function LocationCard() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#132228] rounded-3xl p-6 sm:p-7 border border-[#EBF1F4] dark:border-[#223640] shadow-xs space-y-4 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-[#18343B] dark:text-white">
          {t.common.building}
        </h4>
        <a
          href={CLINIC_INFO.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold text-[#087E8B] dark:text-[#38C6D6] hover:text-[#075B66] dark:hover:text-[#4de0f0] flex items-center gap-1 transition-colors"
        >
          <span>{t.common.openInMaps}</span>
          <ExternalLink className="size-3" />
        </a>
      </div>

      {/* Styled Map Preview Card */}
      <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-[#D5F3FC] dark:border-[#223640] bg-[#CDEEF4] dark:bg-[#102730] flex items-center justify-center p-4">
        {/* Abstract Stylized Vector Map Background of San Francisco */}
        <svg
          className="absolute inset-0 w-full h-full object-cover opacity-75 dark:opacity-40"
          viewBox="0 0 600 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Water background */}
          <rect width="600" height="340" fill="#BFE8F0" />
          
          {/* Land mass shape (SF Peninsula & Marin) */}
          <path
            d="M0,0 L200,0 C220,60 250,90 280,120 C240,150 200,160 170,190 C150,210 130,260 100,340 L0,340 Z"
            fill="#D9F2F7"
          />
          <path
            d="M320,170 C360,180 420,200 480,210 C530,220 570,250 600,280 L600,340 L280,340 C280,270 290,220 320,170 Z"
            fill="#EAF8FA"
          />

          {/* Golden Gate / Bay Bridge Line */}
          <line
            x1="280"
            y1="120"
            x2="320"
            y2="170"
            stroke="#96D8E4"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <line
            x1="450"
            y1="220"
            x2="580"
            y2="200"
            stroke="#96D8E4"
            strokeWidth="3"
          />

          {/* Road Grids */}
          <line x1="260" y1="210" x2="430" y2="250" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="280" y1="190" x2="440" y2="280" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="330" y1="170" x2="330" y2="340" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="370" y1="180" x2="370" y2="340" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="410" y1="190" x2="410" y2="340" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>

        {/* Studio Pin Floating Badge */}
        <div className="relative z-10 bg-white/95 dark:bg-[#132228]/95 backdrop-blur-md rounded-xl p-3 shadow-md border border-[#EBF1F4] dark:border-[#223640] flex items-center gap-2.5">
          <div className="size-7 rounded-lg bg-[#E0F8FF] dark:bg-[#087E8B]/25 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6]">
            <svg
              className="size-3.5 fill-current text-[#087E8B] dark:text-[#38C6D6]"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-[#18343B] dark:text-white">
              LUMI Dental Studio
            </p>
            <p className="text-[11px] font-medium text-[#5B7279] dark:text-[#9FB1B8]">
              {isRTL ? "جناح 1400 • 450 شارع سوتر" : "Suite 1400 • 450 Sutter"}
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Callout Banner */}
      <a
        href={`tel:${CLINIC_INFO.contact.phoneRaw}`}
        className="block bg-[#E0F8FF]/80 dark:bg-[#087E8B]/20 hover:bg-[#E0F8FF] dark:hover:bg-[#087E8B]/30 rounded-xl p-3.5 border border-[#D5F3FC] dark:border-[#087E8B]/40 transition-colors"
      >
        <div className="flex items-start gap-2.5">
          <div className="size-6 rounded-lg bg-white dark:bg-[#0E1A1F] flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 mt-0.5">
            <AlertCircle className="size-3.5" />
          </div>
          <div>
            <h5 className="text-xs font-bold text-[#18343B] dark:text-white">
              {t.aboutPage.contact.emergencyTitle}
            </h5>
            <p className="text-[11px] text-[#5B7279] dark:text-[#9FB1B8] mt-0.5 leading-snug">
              {t.aboutPage.contact.emergencyDesc}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}
