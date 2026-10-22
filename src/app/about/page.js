"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import AboutHero from "@/components/about/AboutHero";
import ClinicianProfile from "@/components/about/ClinicianProfile";
import PracticePhilosophy from "@/components/about/PracticePhilosophy";
import AppointmentForm from "@/components/about/AppointmentForm";
import StudioReception from "@/components/about/StudioReception";
import LocationCard from "@/components/about/LocationCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const { t } = useLanguage();

  const handleOpenBooking = (serviceName) => {
    if (typeof serviceName === "string") {
      setSelectedService(serviceName);
    } else {
      setSelectedService(null);
    }
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] dark:bg-[#0B1519] text-[#18343B] dark:text-[#E6F1F4] transition-colors duration-300">
      {/* 1. Header / Navigation with About & Contact active */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        {/* 2. Introductory Hero Section */}
        <AboutHero />

        {/* 3. Lead Clinician Profile: Dr. Elena Vance, DDS */}
        <ClinicianProfile />

        {/* 4. Practice Philosophy: 3 Feature Cards */}
        <PracticePhilosophy onOpenBooking={() => handleOpenBooking()} />

        {/* 5. Schedule Your Visit & Reach Us Section */}
        <section
          id="contact"
          className="py-16 sm:py-20 bg-[#F0FBFF]/40 dark:bg-[#0E1A1F] border-t border-[#EBF1F4] dark:border-[#182830] transition-colors duration-300"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <ScrollReveal animation="fade-up">
              <div className="max-w-2xl mb-10 sm:mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-[#18343B] dark:text-white tracking-tight">
                  {t.aboutPage.contact.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#5B7279] dark:text-[#9FB1B8] leading-relaxed">
                  {t.aboutPage.contact.subtitle}
                </p>
              </div>
            </ScrollReveal>

            {/* 2-Column Contact & Reception Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Form */}
              <ScrollReveal animation="fade-up" delay={100} className="lg:col-span-7">
                <AppointmentForm />
              </ScrollReveal>

              {/* Right Column: Reception & Location Details */}
              <ScrollReveal animation="fade-up" delay={200} className="lg:col-span-5 space-y-6">
                <StudioReception />
                <LocationCard />
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* 6. Shared Studio Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Reservation Dialog */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedService}
      />
    </div>
  );
}
