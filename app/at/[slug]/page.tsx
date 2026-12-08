import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { getPageBySlug, getPublishedSlugs } from "@/lib/directus";
import { OffersPage } from "@/components/OffersPage";

// ISR: regenerate at most every 60s; on-demand revalidation via /api/revalidate.
export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = await getPageBySlug(slug);
  if (!resolved) return { title: "Not found" };

  const { page } = resolved;
  const name = `${page.title} ${page.subtitle}`.trim();
  // Per-page SEO overrides (metaTitle / metaDescription) win; otherwise fall
  // back to a hotel-oriented default built from the name + tagline.
  const title = page.metaTitle ?? `${name} — Exclusive Offers & Guest Directory`;
  // Long form for the SERP meta description (Google shows ~150–160 chars).
  const description =
    page.metaDescription ??
    `${page.tagline ? `${page.tagline} ` : ""}Explore exclusive offers, our guest directory, dining, spa and experiences at ${name}.`;
  // Shorter form for social cards (previews truncate past ~125 chars on mobile).
  const socialDescription =
    page.metaDescription ??
    `${page.tagline ? `${page.tagline} ` : ""}Offers, guest directory, dining, spa & experiences at ${name}.`;

  // Prefer a purpose-built 1200×630 social share card when one exists for this
  // page (public/og/<slug>.jpg); otherwise fall back to the backdrop photo.
  const hasCard = existsSync(join(process.cwd(), "public", "og", `${slug}.jpg`));
  const ogImage = hasCard
    ? {
        url: `/og/${slug}.jpg`,
        width: 1200,
        height: 630,
        alt: `${name} — Book Direct & Save on exclusive offers`,
      }
    : page.backdrop
      ? { url: page.backdrop }
      : null;

  return {
    title,
    description,
    alternates: { canonical: `/at/${slug}` },
    openGraph: {
      title,
      description: socialDescription,
      type: "website",
      siteName: "Blue Karma Secrets",
      url: `/at/${slug}`,
      images: ogImage ? [ogImage] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: ogImage ? [ogImage.url] : undefined,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = await getPageBySlug(slug);
  if (!resolved) notFound();
  return <OffersPage resolved={resolved} />;
}
