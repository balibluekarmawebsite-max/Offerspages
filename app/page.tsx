import { notFound, redirect } from "next/navigation";
import { getPublishedSlugs } from "@/lib/directus";

export const revalidate = 60;

/**
 * Root of the offers domain. Until a dedicated landing page exists, send
 * visitors to the first published property so they never see a placeholder.
 */
export default async function Home() {
  const slugs = await getPublishedSlugs();
  if (slugs.length === 0) notFound();
  redirect(`/at/${slugs[0]}`);
}
