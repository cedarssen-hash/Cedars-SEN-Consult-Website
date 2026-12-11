import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("therapy-intervention");

export const metadata: Metadata = {
  title: "Therapy & Intervention",
  description: "Personalised, evidence-based therapeutic and educational interventions designed to support communication, behaviour, learning and development.",
};

export default function TherapyInterventionPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
