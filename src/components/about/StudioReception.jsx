"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinicInfo";
import { useLanguage } from "@/context/LanguageContext";

export default function StudioReception() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#132228] rounded-3xl p-7 sm:p-8 border border-[#EBF1F4] dark:border-[#223640] shadow-xs transition-colors duration-300">
      <h3 className="text-xl font-bold text-[#18343B] dark:text-white tracking-tight mb-5">
        {t.aboutPage.contact.receptionTitle}
      </h3>

      <div className="space-y-4">
        {/* Studio Address */}
        <div className="flex items-start gap-3.5">
          <div className="size-9 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 mt-0.5">
            <MapPin className="size-4" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-white">
              {t.aboutPage.contact.studioAddress}
            </p>
            <p className="text-xs sm:text-sm text-[#5B7279] dark:text-[#9FB1B8] mt-0.5 leading-relaxed">
              {t.common.addressStreet}
              <br />
              {t.common.addressCity}
            </p>
          </div>
        </div>

        {/* Direct Line */}
        <div className="flex items-start gap-3.5">
          <div className="size-9 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 mt-0.5">
            <Phone className="size-4" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-white">
              {t.aboutPage.contact.directLine}
            </p>
            <a
              href={`tel:${CLINIC_INFO.contact.phoneRaw}`}
              dir="ltr"
              className="text-xs sm:text-sm text-[#087E8B] dark:text-[#38C6D6] hover:text-[#075B66] dark:hover:text-[#4de0f0] font-medium mt-0.5 block transition-colors text-start"
            >
              {CLINIC_INFO.contact.phone}
            </a>
          </div>
        </div>

        {/* Concierge Desk */}
        <div className="flex items-start gap-3.5">
          <div className="size-9 rounded-xl bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#D5F3FC] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] shrink-0 mt-0.5">
            <Mail className="size-4" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-white">
              {t.aboutPage.contact.conciergeDesk}
            </p>
            <a
              href={`mailto:${CLINIC_INFO.contact.email}`}
              className="text-xs sm:text-sm text-[#087E8B] dark:text-[#38C6D6] hover:text-[#075B66] dark:hover:text-[#4de0f0] font-medium mt-0.5 block transition-colors"
            >
              {CLINIC_INFO.contact.email}
            </a>
          </div>
        </div>
      </div>

      {/* Practice Hours */}
      <div className="mt-6 pt-5 border-t border-[#EBF1F4] dark:border-[#223640]">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-white mb-3">
          {t.aboutPage.contact.practiceHours}
        </h4>
        <div className="space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between text-[#5B7279] dark:text-[#9FB1B8]">
            <span>{t.aboutPage.contact.mondayFriday}</span>
            <span className="font-semibold text-[#18343B] dark:text-white">
              {isRTL ? "8:00 ص - 6:00 م" : CLINIC_INFO.hours.weekday}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#5B7279] dark:text-[#9FB1B8]">
            <span>{t.aboutPage.contact.saturday}</span>
            <span className="font-semibold text-[#18343B] dark:text-white">
              {t.common.hoursSatOnly}
            </span>
          </div>
          <div className="flex items-center justify-between text-[#5B7279] dark:text-[#9FB1B8]">
            <span>{t.aboutPage.contact.sunday}</span>
            <span className="font-semibold text-[#5B7279]/70 dark:text-[#9FB1B8]/60">
              {t.common.hoursSun}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
