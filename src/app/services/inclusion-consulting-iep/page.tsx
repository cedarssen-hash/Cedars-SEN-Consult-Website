import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("inclusion-consulting-iep");

export const metadata: Metadata = {
  title: "Inclusion Consulting & IEP Development",
  description: "Professional SEN consultancy and educational support for sustainable and inclusive learning environments.",
};

export default function InclusionConsultingIepPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
