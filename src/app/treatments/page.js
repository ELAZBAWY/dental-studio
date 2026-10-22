"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import TreatmentsHero from "@/components/treatments/TreatmentsHero";
import TreatmentFilters from "@/components/treatments/TreatmentFilters";
import TreatmentsGrid from "@/components/treatments/TreatmentsGrid";
import LumiMethodSection from "@/components/treatments/LumiMethodSection";
import TreatmentCTA from "@/components/treatments/TreatmentCTA";

export default function TreatmentsPage() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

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
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] text-[#18343B] dark:bg-[#071418] dark:text-[#E8F4F7] transition-colors duration-200">
      {/* 1. Header / Navigation (Treatments link active) */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1 animate-fade-in">
        {/* 2. Hero Section with stats */}
        <TreatmentsHero />

        {/* 3. Treatments Section: Category Filters + Treatment Cards Grid */}
        <section className="py-10 sm:py-14 bg-[#F8FAFB] dark:bg-[#071418]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Filter Pills */}
            <TreatmentFilters
              activeCategoryIndex={activeCategoryIndex}
              onSelectCategoryIndex={setActiveCategoryIndex}
            />

            {/* 6 Treatment Cards Grid */}
            <TreatmentsGrid
              activeCategoryIndex={activeCategoryIndex}
              onSelectTreatment={handleOpenBooking}
            />
          </div>
        </section>

        {/* 4. The LUMI Method Section */}
        <LumiMethodSection />

        {/* 5. Appointment CTA Section */}
        <TreatmentCTA onOpenBooking={() => handleOpenBooking()} />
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
