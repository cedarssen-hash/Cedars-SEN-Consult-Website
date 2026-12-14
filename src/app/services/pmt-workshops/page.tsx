import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("pmt-workshops");

export const metadata: Metadata = {
  title: "PMT & Workshops",
  description: "Practical knowledge and strategies to help parents and caregivers support development at home.",
  alternates: { canonical: "/services/pmt-workshops" },
  openGraph: {
    type: "website",
    title: "PMT & Workshops",
    description: "Practical knowledge and strategies to help parents and caregivers support development at home.",
    url: "/services/pmt-workshops",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

export default function PmtWorkshopsPage() {
  if (!category) return null;
  return <ServiceCategoryPage category={category} />;
}
