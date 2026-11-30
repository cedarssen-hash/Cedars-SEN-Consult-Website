import type { Metadata } from "next";

export function getSiteUrl(): URL | undefined {
  const configured = process.env.SITE_URL?.trim();
  if (!configured) return undefined;

  try {
    const url = new URL(configured);
    if (url.protocol !== "https:" && url.hostname !== "localhost") return undefined;
    return new URL(url.origin);
  } catch {
    return undefined;
  }
}

export function canonicalMetadata(path: string): Metadata {
  const siteUrl = getSiteUrl();
  return siteUrl ? { alternates: { canonical: new URL(path, siteUrl).toString() } } : {};
}

