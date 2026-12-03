import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * On-demand ISR endpoint. Call from a Directus "flow" webhook on save:
 *
 *   POST /api/revalidate
 *   { "secret": "<REVALIDATE_SECRET>", "slug": "bluekarmaseminyak" }
 *
 * Omit "slug" to refresh all pages data (revalidates the "pages" cache tag).
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  let body: { secret?: string; slug?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  if (!secret || body.secret !== secret) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  if (body.slug) {
    revalidatePath(`/at/${body.slug}`);
    return NextResponse.json({ ok: true, revalidated: `/at/${body.slug}` });
  }

  // No slug: refresh every property page (all instances of the dynamic route).
  revalidatePath("/at/[slug]", "page");
  return NextResponse.json({ ok: true, revalidated: "/at/[slug]" });
}
