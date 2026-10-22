"use client";

import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ServicesSection from "@/components/ServicesSection";
import DoctorProfileSection from "@/components/DoctorProfileSection";
import VisitStepsSection from "@/components/VisitStepsSection";
import AppointmentCTA from "@/components/AppointmentCTA";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleOpenBooking = (serviceName) => {
    if (typeof serviceName === "string") {
      setSelectedService(serviceName);
    }
    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFB] dark:bg-[#0B1519] text-[#18343B] dark:text-[#E6F1F4] transition-colors duration-300">
      {/* 1. Header / Navigation */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        {/* 2. Hero Section with main image and floating information cards */}
        <HeroSection onOpenBooking={() => handleOpenBooking()} />

        {/* 3. Three clinic feature cards */}
        <FeaturesSection />

        {/* 4. Comprehensive Dental Services section with six service cards */}
        <ServicesSection onOpenBooking={handleOpenBooking} />

        {/* 5. Doctor profile section for Dr. Elena Vance, DDS */}
        <DoctorProfileSection onOpenBooking={() => handleOpenBooking()} />

        {/* 6. Three-step patient journey section */}
        <VisitStepsSection onOpenBooking={() => handleOpenBooking()} />

        {/* 7. Large appointment CTA section */}
        <AppointmentCTA onOpenBooking={() => handleOpenBooking()} />
      </main>

      {/* 8. Footer with clinic details, contact info, navigation, legal links */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Interactive Reservation Modal */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={handleCloseBooking}
        initialService={selectedService}
      />
    </div>
  );
}
