import type { Metadata } from "next";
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
  const title = `${page.title} ${page.subtitle} — Offers`.trim();
  const description = page.tagline ?? `${page.title} ${page.subtitle}`;
  const image = page.logo || page.backdrop;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `/at/${page.slug}`,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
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
