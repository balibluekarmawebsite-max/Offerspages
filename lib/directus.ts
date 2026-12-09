import { getSeedEntry, getSeedSlugs } from "./data";
import { resolvePage } from "./visibility";
import type { Button, Page, ResolvedPage } from "./types";

/**
 * Data access layer.
 *
 * When DIRECTUS_URL is empty we serve the bundled seed data (lib/data.ts) so
 * the frontend runs with no CMS. When DIRECTUS_URL is set we fetch from the
 * live Directus REST API. Everything above this file (routes, components) is
 * agnostic to the source — they only ever call getPageBySlug / getPublishedSlugs.
 */

const DIRECTUS_URL = process.env.DIRECTUS_URL?.replace(/\/$/, "") ?? "";
const DIRECTUS_TOKEN = process.env.DIRECTUS_TOKEN ?? "";
const useDirectus = DIRECTUS_URL.length > 0;

/** Fetch published slugs (for generateStaticParams). */
export async function getPublishedSlugs(): Promise<string[]> {
  if (!useDirectus) return getSeedSlugs();
  const rows = await directusFetch<{ slug: string }[]>(
    "/items/pages",
    { "filter[status][_eq]": "published", "fields": "slug", "limit": "-1" },
  );
  return rows.map((r) => r.slug);
}

/**
 * Fetch a single published page by slug, with its visible buttons grouped by
 * section. Returns null for unknown or draft pages (→ notFound()).
 */
export async function getPageBySlug(slug: string): Promise<ResolvedPage | null> {
  if (!useDirectus) {
    const entry = getSeedEntry(slug);
    if (!entry || entry.page.status !== "published") return null;
    return resolvePage(entry.page, entry.buttons);
  }

  const rows = await directusFetch<DirectusPageRow[]>("/items/pages", {
    "filter[slug][_eq]": slug,
    "filter[status][_eq]": "published",
    "fields": "*,buttons.*",
    "limit": "1",
  });
  const row = rows[0];
  if (!row) return null;
  const { page, buttons } = mapDirectusPage(row);
  return resolvePage(page, buttons);
}

// ---------------------------------------------------------------------------
// Directus REST helpers (only used when DIRECTUS_URL is set)
// ---------------------------------------------------------------------------

async function directusFetch<T>(
  path: string,
  params: Record<string, string>,
): Promise<T> {
  const url = new URL(DIRECTUS_URL + path);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);

  const res = await fetch(url, {
    headers: DIRECTUS_TOKEN ? { Authorization: `Bearer ${DIRECTUS_TOKEN}` } : {},
    // ISR: pages revalidate on a timer and on-demand via /api/revalidate.
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error(`Directus ${path} failed: ${res.status} ${res.statusText}`);
  }
  const json = (await res.json()) as { data: T };
  return json.data;
}

/** Resolve a Directus file id / relative path to an absolute asset URL. */
function assetUrl(file: string | null | undefined): string {
  if (!file) return "";
  if (/^https?:\/\//.test(file) || file.startsWith("/")) return file;
  return `${DIRECTUS_URL}/assets/${file}`;
}

// The shape below reflects the Directus schema in PROJECT_PLAN.md §3 plus the
// presentation fields. Adjust field names here if the CMS schema differs —
// this mapping function is the single place that needs to change.
type DirectusButtonRow = {
  id: string;
  section: string;
  label: string;
  subtitle?: string | null;
  url?: string | null;
  icon: Button["icon"];
  sort: number | null;
  active: boolean;
  featured?: boolean | null;
  display?: boolean | null;
  value?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
};

type DirectusPageRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  brand_name?: string | null;
  brand_suffix?: string | null;
  location?: string | null;
  tagline?: string | null;
  logo?: string | null;
  backdrop?: string | null;
  footer_title?: string | null;
  footer_logo?: string | null;
  footer_caption?: string | null;
  theme_primary?: string | null;
  theme_bg?: string | null;
  meta_title?: string | null;
  meta_description?: string | null;
  status: "draft" | "published";
  sections?: Page["sections"] | null;
  social_links?: Page["socialLinks"] | null;
  gallery?: string[] | null;
  pdf_url?: string | null;
  buttons?: DirectusButtonRow[] | null;
};

function mapDirectusPage(row: DirectusPageRow): { page: Page; buttons: Button[] } {
  const page: Page = {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    brandName: row.brand_name ?? row.title,
    brandSuffix: row.brand_suffix ?? undefined,
    location: row.location ?? "",
    tagline: row.tagline ?? undefined,
    logo: assetUrl(row.logo),
    backdrop: assetUrl(row.backdrop),
    footerTitle: row.footer_title ?? undefined,
    footerLogo: assetUrl(row.footer_logo),
    footerCaption: row.footer_caption ?? undefined,
    themePrimary: row.theme_primary ?? undefined,
    themeBg: row.theme_bg ?? undefined,
    metaTitle: row.meta_title ?? undefined,
    metaDescription: row.meta_description ?? undefined,
    status: row.status,
    sections: row.sections ?? [],
    socialLinks: row.social_links ?? [],
    gallery:
      Array.isArray(row.gallery) && row.gallery.length
        ? row.gallery.map((g) => assetUrl(g))
        : undefined,
    pdfUrl: row.pdf_url ? assetUrl(row.pdf_url) : undefined,
  };
  const buttons: Button[] = (row.buttons ?? []).map((b) => ({
    id: b.id,
    section: b.section,
    label: b.label,
    subtitle: b.subtitle ?? undefined,
    url: b.url ?? undefined,
    icon: b.icon,
    sort: b.sort ?? 0,
    active: b.active,
    featured: b.featured ?? false,
    display: b.display ?? false,
    value: b.value ?? undefined,
    startsAt: b.starts_at ?? null,
    endsAt: b.ends_at ?? null,
  }));
  return { page, buttons };
}
