import type { MetadataRoute } from "next";
import { audiences } from "@/data/audiences";
import { programmes } from "@/data/programmes";
import { resources } from "@/data/resources";
import { services } from "@/data/services";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  const routes = [
    "/",
    "/about",
    "/services",
    ...services.map(({ slug }) => `/services/${slug}`),
    "/who-we-work-with",
    ...audiences.map(({ slug }) => `/who-we-work-with/${slug}`),
    "/programmes",
    ...programmes.map(({ slug }) => `/programmes/${slug}`),
    "/resources",
    ...resources.map(({ slug }) => `/resources/${slug}`),
    "/contact",
    "/faqs",
  ];

  return routes.map((path) => ({ url: new URL(path, siteUrl).toString() }));
}

