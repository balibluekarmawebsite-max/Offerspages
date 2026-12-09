import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { timingSafeEqual } from "node:crypto";

/**
 * On-demand ISR endpoint. Call from a Directus "flow" webhook on save:
 *
 *   POST /api/revalidate
 *   { "secret": "<REVALIDATE_SECRET>", "slug": "bluekarmaseminyak" }
 *
 * Omit "slug" to refresh all pages data (revalidates the "pages" cache tag).
 */

// Never prerender/cache this route.
export const dynamic = "force-dynamic";

/** Constant-time string compare that never throws on length/encoding. */
function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a, "utf8");
  const bb = Buffer.from(b, "utf8");
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

/** Only accept a slug made of the characters our slugs actually use. */
function isValidSlug(slug: string): boolean {
  return /^[a-z0-9-]{1,128}$/.test(slug);
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;

  // Fail closed: refuse if the secret is missing or left at the placeholder.
  if (!secret || secret === "change-me") {
    return NextResponse.json({ ok: false, error: "not configured" }, { status: 503 });
  }

  // Guard against oversized bodies before parsing.
  const raw = await request.text();
  if (raw.length > 4096) {
    return NextResponse.json({ ok: false, error: "payload too large" }, { status: 413 });
  }

  let body: { secret?: string; slug?: string };
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid json" }, { status: 400 });
  }

  if (typeof body.secret !== "string" || !safeEqual(body.secret, secret)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  if (body.slug !== undefined) {
    if (typeof body.slug !== "string" || !isValidSlug(body.slug)) {
      return NextResponse.json({ ok: false, error: "invalid slug" }, { status: 400 });
    }
    revalidatePath(`/at/${body.slug}`);
    return NextResponse.json({ ok: true, revalidated: `/at/${body.slug}` });
  }

  // No slug: refresh every property page (all instances of the dynamic route).
  revalidatePath("/at/[slug]", "page");
  return NextResponse.json({ ok: true, revalidated: "/at/[slug]" });
}
