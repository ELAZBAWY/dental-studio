"use client";

import TreatmentCard from "./TreatmentCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { TREATMENTS } from "@/data/treatmentsData";

export default function TreatmentsGrid({
  activeCategoryIndex,
  onSelectTreatment,
}) {
  const filteredTreatments = TREATMENTS.filter((t) => {
    if (activeCategoryIndex === 0) return true;
    if (activeCategoryIndex === 1) return t.categoryKey === "general";
    if (activeCategoryIndex === 2) return t.categoryKey === "cosmetic";
    if (activeCategoryIndex === 3) return t.categoryKey === "restorative";
    if (activeCategoryIndex === 4) return t.categoryKey === "orthodontics";
    return true;
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredTreatments.map((treatment, idx) => (
        <ScrollReveal key={treatment.id} animation="fade-up" delay={(idx % 3) * 90}>
          <TreatmentCard
            treatment={treatment}
            onSelectTreatment={onSelectTreatment}
          />
        </ScrollReveal>
      ))}
    </div>
  );
}
