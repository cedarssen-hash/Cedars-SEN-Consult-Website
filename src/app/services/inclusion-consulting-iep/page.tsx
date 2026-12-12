import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("inclusion-consulting-iep");

export const metadata: Metadata = {
  title: "Inclusion Consulting & IEP Development",
  description: "Professional SEN consultancy and educational support for sustainable and inclusive learning environments.",
  alternates: { canonical: "/services/inclusion-consulting-iep" },
  openGraph: {
    type: "website",
    title: "Inclusion Consulting & IEP Development",
    description: "Professional SEN consultancy and educational support for sustainable and inclusive learning environments.",
    url: "/services/inclusion-consulting-iep",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

export default function InclusionConsultingIepPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
