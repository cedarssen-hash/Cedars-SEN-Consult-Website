import type { MetadataRoute } from "next";
import { resourceArticles } from "@/data/resources";
import { SITE_URL } from "@/data/site";

const publishedRoutes = [
  ["/", 1],
  ["/about", 0.7],
  ["/services", 0.9],
  ["/services/therapy-intervention", 0.8],
  ["/services/pmt-workshops", 0.8],
  ["/services/assessment", 0.8],
  ["/services/inclusion-consulting-iep", 0.8],
  ["/who-we-work-with", 0.7],
  ["/who-we-work-with/families", 0.7],
  ["/who-we-work-with/schools", 0.7],
  ["/who-we-work-with/hospitals", 0.7],
  ["/programmes", 0.6],
  ["/programmes/parents-playbook", 0.6],
  ["/programmes/quarterly-outreach", 0.6],
  ["/faqs", 0.6],
  ["/resources", 0.6],
  ["/contact", 0.6],
  ["/privacy-policy", 0.3],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publishedRoutes.map(([path, priority]) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...resourceArticles.map((article) => ({
      url: `${SITE_URL}/resources/${article.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.5,
      lastModified: article.updatedAt ?? article.publishedAt,
    })),
  ];
}
