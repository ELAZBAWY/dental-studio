"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Menu, X, Sun, Moon, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

export default function Header({ onOpenBooking }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, setLanguage, t, isRTL } = useLanguage();
  const { theme, toggleTheme, isDark } = useTheme();

  const isTreatments =
    pathname === "/treatments" || pathname?.startsWith("/treatments");
  const isAbout = pathname === "/about" || pathname?.startsWith("/about");
  const isHome = !isTreatments && !isAbout;

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-[#071418]/90 backdrop-blur-md border-b border-[#EBF1F4] dark:border-[#163640] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="size-8 rounded-lg bg-[#E0F8FF] dark:bg-[#11343E] flex items-center justify-center text-[#087E8B] dark:text-[#79D4E2] group-hover:scale-105 transition-transform shrink-0">
            {/* Architectural 4-star icon matching LUMI logo */}
            <svg
              className="size-4 fill-current text-[#087E8B] dark:text-[#79D4E2]"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold text-base sm:text-lg tracking-tight text-[#18343B] dark:text-[#E8F4F7]">
              LUMI
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B7279] dark:text-[#8EA9B1]">
              {t.nav.brandStudio}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Pill Bar */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1 rounded-full bg-[#F8FAFB] dark:bg-[#0E2229] border border-[#EBF1F4] dark:border-[#163640]">
          <Link
            href="/"
            className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all ${
              isHome
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:text-[#087E8B] dark:hover:text-[#79D4E2] hover:bg-white dark:hover:bg-[#122C35] font-medium"
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/treatments"
            className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all ${
              isTreatments
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:text-[#087E8B] dark:hover:text-[#79D4E2] hover:bg-white dark:hover:bg-[#122C35] font-medium"
            }`}
          >
            {t.nav.treatments}
          </Link>
          <Link
            href="/about"
            className={`px-4 py-1.5 rounded-full text-xs tracking-wide transition-all ${
              isAbout
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:text-[#087E8B] dark:hover:text-[#79D4E2] hover:bg-white dark:hover:bg-[#122C35] font-medium"
            }`}
          >
            {t.nav.about}
          </Link>
        </nav>

        {/* Right Controls: Language Switcher, Theme Toggle, Book Button */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Language Switcher Pill */}
          <div className="flex items-center p-0.5 rounded-full bg-[#F8FAFB] dark:bg-[#0E2229] border border-[#EBF1F4] dark:border-[#163640] text-xs">
            <button
              type="button"
              onClick={() => setLanguage("en")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-200 cursor-pointer active:scale-95 ${
                lang === "en"
                  ? "bg-[#087E8B] text-white shadow-xs"
                  : "text-[#5B7279] dark:text-[#8EA9B1] hover:text-[#18343B] dark:hover:text-white"
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage("ar")}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-200 cursor-pointer active:scale-95 ${
                lang === "ar"
                  ? "bg-[#087E8B] text-white shadow-xs"
                  : "text-[#5B7279] dark:text-[#8EA9B1] hover:text-[#18343B] dark:hover:text-white"
              }`}
              aria-label="التبديل إلى العربية"
            >
              العربية
            </button>
          </div>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
            className="size-9 rounded-full border border-[#E2E8F0] dark:border-[#163640] bg-white dark:bg-[#0E2229] flex items-center justify-center text-[#18343B] dark:text-[#E8F4F7] hover:border-[#087E8B] hover:text-[#087E8B] dark:hover:text-[#79D4E2] transition-all duration-200 cursor-pointer active:scale-90"
          >
            {isDark ? (
              <Sun className="size-4 text-[#F5A623] transition-transform duration-300 rotate-0 hover:rotate-45" />
            ) : (
              <Moon className="size-4 text-[#18343B] transition-transform duration-300 hover:-rotate-12" />
            )}
          </button>

          {/* Book Appointment CTA Button */}
          <Button
            onClick={onOpenBooking}
            className="hidden sm:inline-flex bg-[#087E8B] hover:bg-[#075B66] text-white text-xs font-semibold h-9 px-4 rounded-lg shadow-sm transition-all duration-200 cursor-pointer active:scale-95"
          >
            {t.nav.bookAppointment}
          </Button>

          {/* Patient Portal User Button */}
       

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#18343B] dark:text-[#E8F4F7] hover:bg-[#F8FAFB] dark:hover:bg-[#0E2229] border border-[#E2E8F0] dark:border-[#163640] cursor-pointer active:scale-90 transition-all duration-200"
            aria-label={t.nav.openMenu}
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EBF1F4] dark:border-[#163640] bg-white dark:bg-[#071418] px-4 pt-3 pb-5 space-y-2 animate-in slide-in-from-top-2 duration-200">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm ${
              isHome
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:bg-[#F8FAFB] dark:hover:bg-[#0E2229] font-medium"
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/treatments"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm ${
              isTreatments
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:bg-[#F8FAFB] dark:hover:bg-[#0E2229] font-medium"
            }`}
          >
            {t.nav.treatments}
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2 rounded-lg text-sm ${
              isAbout
                ? "bg-[#E0F8FF] dark:bg-[#133A44] text-[#087E8B] dark:text-[#79D4E2] font-semibold"
                : "text-[#5B7279] dark:text-[#8EA9B1] hover:bg-[#F8FAFB] dark:hover:bg-[#0E2229] font-medium"
            }`}
          >
            {t.nav.about}
          </Link>
          <div className="pt-2 border-t border-[#EBF1F4] dark:border-[#163640] flex flex-col gap-2">
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full bg-[#087E8B] hover:bg-[#075B66] text-white text-sm font-semibold h-10 rounded-lg cursor-pointer"
            >
              {t.nav.bookAppointment}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
