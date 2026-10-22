"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Sparkles,
  CheckCircle2,
  User,
  Mail,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { TREATMENTS } from "@/data/treatmentsData";

const TIME_SLOTS = [
  "8:30 AM",
  "10:00 AM",
  "11:30 AM",
  "1:30 PM",
  "3:00 PM",
  "4:30 PM",
];

function BookingModalInner({ isOpen, onClose, initialService }) {
  const { t, lang, isRTL } = useLanguage();

  const treatmentOptions = TREATMENTS.map(
    (item) => item.title[lang] || item.title.en
  );

  const [formData, setFormData] = useState({
    treatment: initialService || treatmentOptions[0] || "General Dentistry",
    clinician: "Dr. Elena Vance, DDS",
    date: "",
    timeSlot: "10:00 AM",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setIsSubmitted(false);
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[560px] p-0 overflow-hidden rounded-2xl border-[#EBF1F4] dark:border-[#223640] bg-white dark:bg-[#132228] shadow-2xl transition-colors duration-300">
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-[#087E8B] to-[#075B66] p-6 text-white relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-semibold tracking-wider uppercase">
              <Sparkles className="size-3" />
              {t.bookingModal.tag}
            </span>
          </div>
          <DialogTitle className="text-2xl font-bold text-white tracking-tight">
            {t.bookingModal.title}
          </DialogTitle>
          <DialogDescription className="text-white/80 text-sm mt-1">
            {t.bookingModal.subtitle}
          </DialogDescription>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center flex flex-col items-center">
            <div className="size-16 rounded-full bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#A8EBF7] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] mb-4">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="text-xl font-bold text-[#18343B] dark:text-white">
              {t.bookingModal.confirmedTitle}
            </h3>
            <p className="text-[#5B7279] dark:text-[#9FB1B8] text-sm mt-2 max-w-sm">
              {t.bookingModal.confirmedDesc1}{" "}
              <strong className="text-[#18343B] dark:text-white">
                {formData.name || (isRTL ? "عزيزنا المريض" : "valued patient")}
              </strong>
              . {t.bookingModal.confirmedDesc2}{" "}
              <strong className="text-[#18343B] dark:text-white">
                {formData.treatment}
              </strong>{" "}
              {formData.date ? (
                <>
                  {t.bookingModal.confirmedDesc3}{" "}
                  <strong className="text-[#18343B] dark:text-white" dir="ltr">
                    {formData.date}
                  </strong>{" "}
                  {t.bookingModal.confirmedDesc4}{" "}
                  <strong className="text-[#18343B] dark:text-white" dir="ltr">
                    {formData.timeSlot}
                  </strong>
                </>
              ) : (
                <>
                  {t.bookingModal.confirmedDesc4}{" "}
                  <strong className="text-[#18343B] dark:text-white" dir="ltr">
                    {formData.timeSlot}
                  </strong>
                </>
              )}
              .
            </p>
            <div className="mt-6 p-4 rounded-xl bg-[#F8FAFB] dark:bg-[#0E1A1F] border border-[#EBF1F4] dark:border-[#223640] text-start w-full text-xs text-[#5B7279] dark:text-[#9FB1B8] space-y-1.5">
              <p className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-[#087E8B] dark:text-[#38C6D6] shrink-0" />
                <span>
                  {t.bookingModal.sentTo}{" "}
                  <strong className="text-[#18343B] dark:text-white" dir="ltr">
                    {formData.email || (isRTL ? "بريدك الإلكتروني" : "your email")}
                  </strong>
                </span>
              </p>
              <p className={isRTL ? "pr-6" : "pl-6"}>
                {t.bookingModal.studioLocation}
              </p>
            </div>
            <Button
              onClick={handleClose}
              className="mt-6 w-full bg-[#087E8B] hover:bg-[#075B66] text-white py-2.5 rounded-lg font-semibold"
            >
              {t.bookingModal.done}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                {t.bookingModal.selectTreatment}
              </label>
              <select
                value={formData.treatment}
                onChange={(e) =>
                  setFormData({ ...formData, treatment: e.target.value })
                }
                className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30"
              >
                {treatmentOptions.map((trName) => (
                  <option key={trName} value={trName} className="bg-white dark:bg-[#0E1A1F] text-[#18343B] dark:text-white">
                    {trName}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.bookingModal.preferredDate}
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onFocus={(e) => {
                    if (!e.target.min) {
                      e.target.min = new Date().toISOString().split("T")[0];
                    }
                  }}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.bookingModal.timeSlot}
                </label>
                <select
                  value={formData.timeSlot}
                  onChange={(e) =>
                    setFormData({ ...formData, timeSlot: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30"
                >
                  {TIME_SLOTS.map((ts) => (
                    <option key={ts} value={ts} className="bg-white dark:bg-[#0E1A1F] text-[#18343B] dark:text-white">
                      {ts}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.bookingModal.fullName}
                </label>
                <div className="relative">
                  <User
                    className={`size-4 absolute top-3.5 text-[#5B7279] dark:text-[#9FB1B8] ${
                      isRTL ? "right-3.5" : "left-3.5"
                    }`}
                  />
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className={`w-full h-11 ${
                      isRTL ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                    } rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.bookingModal.phone}
                </label>
                <div className="relative">
                  <Phone
                    className={`size-4 absolute top-3.5 text-[#5B7279] dark:text-[#9FB1B8] ${
                      isRTL ? "right-3.5" : "left-3.5"
                    }`}
                  />
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="(415) 555-0199"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className={`w-full h-11 ${
                      isRTL ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                    } rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30`}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                {t.bookingModal.email}
              </label>
              <div className="relative">
                <Mail
                  className={`size-4 absolute top-3.5 text-[#5B7279] dark:text-[#9FB1B8] ${
                    isRTL ? "right-3.5" : "left-3.5"
                  }`}
                />
                <input
                  type="email"
                  required
                  dir="ltr"
                  placeholder="jane@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className={`w-full h-11 ${
                    isRTL ? "pr-10 pl-3.5" : "pl-10 pr-3.5"
                  } rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30`}
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="px-4 py-2 border-[#E2E8F0] dark:border-[#223640] text-[#5B7279] dark:text-[#9FB1B8] hover:bg-[#F8FAFB] dark:hover:bg-[#182C34]"
              >
                {t.bookingModal.cancel}
              </Button>
              <Button
                type="submit"
                className="bg-[#087E8B] hover:bg-[#075B66] text-white px-6 py-2 rounded-lg font-semibold shadow-sm transition-colors"
              >
                {t.bookingModal.confirm}
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default function BookingModal({ isOpen, onClose, initialService }) {
  if (!isOpen) return null;
  return (
    <BookingModalInner
      key={initialService || "default"}
      isOpen={isOpen}
      onClose={onClose}
      initialService={initialService}
    />
  );
}
