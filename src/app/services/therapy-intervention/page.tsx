import type { Metadata } from "next";
import { ServiceCategoryPage } from "@/components/services/service-category-page";
import { getServiceCategory } from "@/data/services";

const category = getServiceCategory("therapy-intervention");

export const metadata: Metadata = {
  title: "Therapy & Intervention",
  description: "Personalised, evidence-based therapeutic and educational interventions designed to support communication, behaviour, learning and development.",
  alternates: { canonical: "/services/therapy-intervention" },
  openGraph: {
    type: "website",
    title: "Therapy & Intervention",
    description: "Personalised, evidence-based therapeutic and educational interventions designed to support communication, behaviour, learning and development.",
    url: "/services/therapy-intervention",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Cedars Special Needs Consult" }],
  },
};

export default function TherapyInterventionPage() {
  if (!category) return null;
  return (
    <ServiceCategoryPage
      category={category}
      heroImage={{
        src: "/images/services/therapy-intervention-play-session.jpg",
        alt: "A therapist and young child playing with colourful learning blocks.",
      }}
    />
  );
}
