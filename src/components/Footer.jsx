"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";
import { CLINIC_INFO } from "@/data/clinicInfo";

export default function Footer({ onOpenBooking }) {
  const { t, isRTL } = useLanguage();
  const c = t.common;

  return (
    <footer className="bg-white dark:bg-[#071418] border-t border-[#EBF1F4] dark:border-[#163640] pt-14 pb-12 text-[#18343B] dark:text-[#E8F4F7] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4 Columns Grid */}
        <ScrollReveal animation="fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1: Brand Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 group">
              <div className="size-7 rounded-lg bg-[#E0F8FF] dark:bg-[#11343E] flex items-center justify-center text-[#087E8B] dark:text-[#79D4E2]">
                <svg
                  className="size-3.5 fill-current text-[#087E8B] dark:text-[#79D4E2]"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
                </svg>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-bold text-base tracking-tight text-[#18343B] dark:text-[#E8F4F7]">
                  LUMI
                </span>
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#5B7279] dark:text-[#8EA9B1]">
                  {t.nav.brandShort}
                </span>
              </div>
            </Link>
            <p className="mt-3.5 text-xs sm:text-sm text-[#5B7279] dark:text-[#8EA9B1] leading-relaxed max-w-xs">
              {c.footerDescription}
            </p>
          </div>

          {/* Column 2: Clinical Studio */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-[#18343B] dark:text-[#E8F4F7] mb-3.5">
              {c.clinicalStudio}
            </h4>
            <div className="text-xs sm:text-sm text-[#5B7279] dark:text-[#8EA9B1] space-y-1 leading-relaxed">
              <p>{c.addressStreet}</p>
              <p>{c.addressCity}</p>
              <p>{c.addressCountry}</p>
            </div>
          </div>

          {/* Column 3: Hours & Contact */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-[#18343B] dark:text-[#E8F4F7] mb-3.5">
              {c.hoursContact}
            </h4>
            <div className="text-xs sm:text-sm text-[#5B7279] dark:text-[#8EA9B1] space-y-1.5 leading-relaxed">
              <p>{c.hoursMonFri}</p>
              <p>{c.hoursSat}</p>
              <p>
                <a
                  href={`mailto:${c.email}`}
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
                >
                  {c.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${CLINIC_INFO.contact.phoneRaw}`}
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
                  dir="ltr"
                >
                  {c.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Column 4: Navigation */}
          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-[#18343B] dark:text-[#E8F4F7] mb-3.5">
              {c.navigation}
            </h4>
            <ul className="text-xs sm:text-sm text-[#5B7279] dark:text-[#8EA9B1] space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/treatments"
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
                >
                  {t.nav.treatments}
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors text-start font-medium cursor-pointer"
                >
                  {t.nav.bookAppointment}
                </button>
              </li>
            </ul>
          </div>
        </div>
        </ScrollReveal>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-6 border-t border-[#EBF1F4] dark:border-[#163640] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B7279] dark:text-[#8EA9B1]">
          <p>{c.copyright}</p>
          <div className="flex items-center gap-6">
            <Link
              href="/about"
              className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
            >
              {c.privacyPolicy}
            </Link>
            <Link
              href="/about"
              className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
            >
              {c.termsOfCare}
            </Link>
            <Link
              href="/about"
              className="hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-colors"
            >
              {c.hipaaCompliance}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
