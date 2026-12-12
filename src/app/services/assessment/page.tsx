import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("assessment");

export const metadata: Metadata = {
  title: "Assessment",
  description: "Autism, ADHD, Dyslexia and other learning difficulty assessment. Learn about Cedars' assessment service and appropriate support pathways.",
};

export default function AssessmentPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
