"use client";

import { useState } from "react";
import { Calendar, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CLINIC_INFO } from "@/data/clinicInfo";
import { useLanguage } from "@/context/LanguageContext";
import { TREATMENTS } from "@/data/treatmentsData";

export default function AppointmentForm() {
  const { t, lang, isRTL } = useLanguage();

  const treatmentOptions = TREATMENTS.map(
    (tr) => tr.title[lang] || tr.title.en
  );

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    treatment: treatmentOptions[0] || "General Dentistry",
    date: "",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.phone.trim() || !formData.date) {
      setError(
        isRTL
          ? "يرجى تعبئة كافة الحقول المطلوبة."
          : "Please fill out all required fields."
      );
      return;
    }

    const todayStr = new Date().toISOString().split("T")[0];
    if (formData.date < todayStr) {
      setError(
        isRTL
          ? "يرجى اختيار تاريخ حالي أو مستقبلي."
          : "Please select a current or upcoming date."
      );
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: "",
      phone: "",
      treatment: treatmentOptions[0] || "General Dentistry",
      date: "",
      notes: "",
    });
  };

  return (
    <div className="bg-white dark:bg-[#132228] rounded-3xl p-7 sm:p-9 border border-[#EBF1F4] dark:border-[#223640] shadow-xs flex flex-col justify-between transition-colors duration-300">
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-[#18343B] dark:text-white tracking-tight">
          {t.aboutPage.contact.formTitle}
        </h3>
        <p className="text-xs sm:text-sm text-[#5B7279] dark:text-[#9FB1B8] mt-1 mb-6">
          {t.aboutPage.contact.formSubtitle}
        </p>

        {submitted ? (
          <div className="py-8 px-4 text-center flex flex-col items-center">
            <div className="size-14 rounded-full bg-[#E0F8FF] dark:bg-[#087E8B]/25 border border-[#A8EBF7] dark:border-[#087E8B]/40 flex items-center justify-center text-[#087E8B] dark:text-[#38C6D6] mb-4">
              <CheckCircle2 className="size-7" />
            </div>
            <h4 className="text-lg font-bold text-[#18343B] dark:text-white">
              {isRTL
                ? "تم استلام طلبك بنجاح (عرض تجريبي)"
                : "Request Received (Frontend Demo)"}
            </h4>
            <p className="text-xs sm:text-sm text-[#5B7279] dark:text-[#9FB1B8] mt-2 max-w-md leading-relaxed">
              {isRTL ? (
                <>
                  شكراً لك،{" "}
                  <strong className="text-[#18343B] dark:text-white">
                    {formData.name}
                  </strong>
                  . تم تسجيل طلبك لـ{" "}
                  <strong className="text-[#18343B] dark:text-white">
                    {formData.treatment}
                  </strong>{" "}
                  بتاريخ{" "}
                  <strong className="text-[#18343B] dark:text-white" dir="ltr">
                    {formData.date}
                  </strong>{" "}
                  ضمن واجهة العرض التجريبية هذه.
                </>
              ) : (
                <>
                  Thank you,{" "}
                  <strong className="text-[#18343B] dark:text-white">
                    {formData.name}
                  </strong>
                  . Your request for{" "}
                  <strong className="text-[#18343B] dark:text-white">
                    {formData.treatment}
                  </strong>{" "}
                  on{" "}
                  <strong className="text-[#18343B] dark:text-white">
                    {formData.date}
                  </strong>{" "}
                  has been logged in this demonstration interface.
                </>
              )}
            </p>
            <div className="mt-4 p-3.5 rounded-xl bg-[#F0FBFF] dark:bg-[#0E1A1F] border border-[#D5F3FC] dark:border-[#223640] text-start text-xs text-[#5B7279] dark:text-[#9FB1B8] space-y-1 w-full">
              <p className="font-semibold text-[#087E8B] dark:text-[#38C6D6]">
                {t.aboutPage.contact.demoNoticeTitle}
              </p>
              <p>
                {t.aboutPage.contact.demoNoticeDesc}{" "}
                <a
                  href={`tel:${CLINIC_INFO.contact.phoneRaw}`}
                  className="font-medium text-[#087E8B] dark:text-[#38C6D6] underline"
                  dir="ltr"
                >
                  {CLINIC_INFO.contact.phone}
                </a>
                .
              </p>
            </div>
            <Button
              type="button"
              onClick={handleReset}
              className="mt-6 bg-[#087E8B] hover:bg-[#075B66] text-white text-xs font-semibold py-2 px-5 rounded-lg"
            >
              {t.aboutPage.contact.anotherRequest}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.aboutPage.contact.fullName} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={t.aboutPage.contact.fullNamePlaceholder}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.aboutPage.contact.phoneNumber} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  placeholder={t.aboutPage.contact.phonePlaceholder}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30"
                />
              </div>
            </div>

            {/* Treatment & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.aboutPage.contact.preferredTreatment}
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

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                  {t.aboutPage.contact.preferredDate} <span className="text-red-500">*</span>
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
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#18343B] dark:text-[#E6F1F4] mb-1.5">
                {t.aboutPage.contact.notes}
              </label>
              <textarea
                rows={3}
                placeholder={t.aboutPage.contact.notesPlaceholder}
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="w-full p-3.5 rounded-lg border border-[#E2E8F0] dark:border-[#223640] bg-white dark:bg-[#0E1A1F] text-sm text-[#18343B] dark:text-white placeholder-[#5B7279]/60 dark:placeholder-[#9FB1B8]/40 focus:outline-none focus:border-[#087E8B] dark:focus:border-[#38C6D6] focus:ring-2 focus:ring-[#D1ECEF] dark:focus:ring-[#087E8B]/30 resize-none"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <Button
                type="submit"
                className="w-full sm:flex-1 bg-[#087E8B] hover:bg-[#075B66] text-white text-xs font-semibold h-11 rounded-lg shadow-sm transition-all inline-flex items-center justify-center gap-2"
              >
                <Calendar className="size-4" />
                <span>{t.aboutPage.contact.submitBtn}</span>
              </Button>

              <a
                href={CLINIC_INFO.contact.whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#A8EBF7] dark:bg-[#087E8B]/25 hover:bg-[#8FD1DE] dark:hover:bg-[#087E8B]/40 text-[#075B66] dark:text-[#38C6D6] text-xs font-semibold h-11 px-5 rounded-lg transition-all"
              >
                <MessageCircle className="size-4" />
                <span>{t.aboutPage.contact.whatsAppBtn}</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
