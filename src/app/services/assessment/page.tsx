import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("assessment");

export const metadata: Metadata = {
  title: "Assessment",
  description: "Autism, ADHD, Dyslexia and other learning difficulty assessment. Learn about Cedars' assessment service and appropriate support pathways.",
  alternates: { canonical: "/services/assessment" },
  openGraph: {
    type: "website",
    title: "Assessment",
    description: "Autism, ADHD, Dyslexia and other learning difficulty assessment. Learn about Cedars' assessment service and appropriate support pathways.",
    url: "/services/assessment",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

export default function AssessmentPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
