import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("pmt-workshops");

export const metadata: Metadata = {
  title: "PMT & Workshops",
  description: "Practical knowledge and strategies to help parents and caregivers support development at home.",
};

export default function PmtWorkshopsPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
