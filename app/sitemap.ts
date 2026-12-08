import type { MetadataRoute } from "next";
import { getPublishedSlugs } from "@/lib/directus";

// Regenerate the sitemap hourly, matching the ISR cadence of the pages.
export const revalidate = 3600;

const siteUrl = process.env.SITE_URL ?? "https://offers.bluekarmasecrets.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({
    url: `${siteUrl}/at/${slug}`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));
}
