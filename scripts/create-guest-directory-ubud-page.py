#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Dijiwa Ubud guest-directory page.

The Ubud counterpart to the Seminyak booklet: the 16-page guest-directory PDF
(rendered to one image per page, served from /docs/ubud-guest-directory/) shown
as a page-flip book, with the source PDF offered as a download. No button list.

Ensures two optional page columns exist in Directus (shared with the Seminyak
booklet page):
  - pages.gallery  (json)   -> ordered list of page-image URLs
  - pages.pdf_url  (string) -> the source PDF, offered as a download

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-guest-directory-ubud-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "guest-directory-blue-karma-ubud"
OLD_SLUG = "guest-directory-blue-karma-dijiwa-ubud"  # pre-rebrand slug, cleaned up below

GALLERY = ["/docs/ubud-guest-directory/%02d.webp" % n for n in range(1, 17)]
PDF_URL = "/docs/guest-directory-ubud.pdf"


def read_env_vals(path, keys):
    vals = {}
    try:
        for line in open(path):
            m = re.match(r"\s*([A-Z_]+)\s*=\s*(.*?)\s*$", line)
            if m and m.group(1) in keys:
                v = m.group(2)
                if len(v) >= 2 and v[0] in "\"'" and v[-1] == v[0]:
                    v = v[1:-1]
                vals[m.group(1)] = v
    except FileNotFoundError:
        pass
    return vals


def req(method, url, token=None, body=None):
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(url, data=data, method=method)
    r.add_header("Content-Type", "application/json")
    if token:
        r.add_header("Authorization", "Bearer " + token)
    try:
        resp = urllib.request.urlopen(r)
        raw = resp.read().decode()
        return resp.status, (json.loads(raw) if raw else {})
    except urllib.error.HTTPError as e:
        raw = e.read().decode()
        try:
            j = json.loads(raw)
        except Exception:
            j = {"raw": raw[:300]}
        return e.code, j
    except Exception as e:
        return 0, {"error": str(e)}


def ensure_field(token, collection, field, ftype, interface, note):
    """Create an optional nullable field on a collection if it doesn't exist."""
    c, _ = req("GET", BASE + "/fields/%s/%s" % (collection, field), token)
    if c == 200:
        print("  field exists: %s.%s" % (collection, field)); return
    payload = {"field": field, "type": ftype,
               "meta": {"interface": interface, "note": note, "width": "full"},
               "schema": {}}
    c, b = req("POST", BASE + "/fields/%s" % collection, token, payload)
    print("  field %s.%s:" % (collection, field), "created" if c < 300 else "ERR " + json.dumps(b)[:200])


def main():
    env = read_env_vals(DIRECTUS_ENV, ("ADMIN_EMAIL", "ADMIN_PASSWORD"))
    c, b = req("POST", BASE + "/auth/login",
               body={"email": env.get("ADMIN_EMAIL", ""), "password": env.get("ADMIN_PASSWORD", "")})
    token = (b.get("data") or {}).get("access_token") if isinstance(b, dict) else None
    if not token:
        print("LOGIN FAILED:", c, json.dumps(b)[:200]); sys.exit(1)
    print("Logged in OK.")

    print("== ensure SEO override fields ==")
    ensure_field(token, "pages", "meta_title", "string", "input",
                 "SEO <title> override. Blank = auto ('<name> — Exclusive Offers & Guest Directory').")
    ensure_field(token, "pages", "meta_description", "text", "input-multiline",
                 "SEO meta + social description override. Blank = auto.")

    print("== ensure document-booklet fields ==")
    ensure_field(token, "pages", "gallery", "json", "list",
                 "Document booklet: ordered page-image URLs (e.g. a guest-directory PDF rendered one image per page). When set, the page shows them as a page-flip book instead of buttons.")
    ensure_field(token, "pages", "pdf_url", "string", "input",
                 "Source PDF for a gallery/booklet page, offered to guests as a 'Download PDF' link.")

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Ubud",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "UBUD, BALI",
        "tagline": "Your guest directory — everything for your stay.",
        "logo": "/assets/blue-karma-mark.png",
        "backdrop": "/assets/ubud-aerial.webp",
        "footer_title": "Stay a little closer",
        "footer_logo": None, "footer_caption": None,
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Blue Karma Dijiwa Ubud — Guest Directory",
        "meta_description": "The Blue Karma Dijiwa Ubud guest directory — welcome letter, services, dining, spa, experiences and hotel information for your stay.",
        "sections": [],
        "gallery": GALLERY,
        "pdf_url": PDF_URL,
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": "https://api.whatsapp.com/send/?phone=6281990071888"},
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/bluekarmaubud/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/bluekarmaubud.official/"},
            {"type": "map", "label": "Find us on the map", "url": "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9"},
            {"type": "email", "label": "Email us", "url": "mailto:reservation@bluekarmasecrets.com"},
            {"type": "phone", "label": "Call us", "url": "tel:+623619081383"},
        ],
    }

    print("== remove old mis-named row (slug used to carry 'dijiwa') ==")
    c, b = req("GET", BASE + "/items/pages?filter[slug][_eq]=%s&fields=id&limit=1" % OLD_SLUG, token)
    orows = b.get("data") if isinstance(b, dict) else None
    if orows:
        oid = orows[0]["id"]
        c2, b2 = req("GET", BASE + "/items/buttons?filter[page][_eq]=%s&fields=id&limit=-1" % oid, token)
        for row in (b2.get("data") or []):
            req("DELETE", BASE + "/items/buttons/%s" % row["id"], token)
        req("DELETE", BASE + "/items/pages/%s" % oid, token)
        print("  removed old page:", OLD_SLUG)
    else:
        print("  (no old page found: %s)" % OLD_SLUG)

    print("== upsert page ==")
    c, b = req("GET", BASE + "/items/pages?filter[slug][_eq]=%s&fields=id&limit=1" % SLUG, token)
    rows = b.get("data") if isinstance(b, dict) else None
    page_id = rows[0]["id"] if rows else None
    if page_id:
        c, b = req("PATCH", BASE + "/items/pages/%s" % page_id, token, page)
        print("  page updated:", page_id if c < 300 else "ERR " + json.dumps(b)[:200])
        c, b = req("GET", BASE + "/items/buttons?filter[page][_eq]=%s&fields=id&limit=-1" % page_id, token)
        for row in (b.get("data") or []):
            req("DELETE", BASE + "/items/buttons/%s" % row["id"], token)
        print("  cleared any old buttons (this page has none)")
    else:
        c, b = req("POST", BASE + "/items/pages", token, page)
        page_id = (b.get("data") or {}).get("id")
        if not page_id:
            print("  PAGE CREATE FAILED:", c, json.dumps(b)[:300]); sys.exit(1)
        print("  page created:", page_id)

    print("  booklet pages:", len(GALLERY), "| pdf:", PDF_URL)

    # Best-effort on-demand revalidation (a frontend build+restart also refreshes it).
    secret = os.environ.get("REVALIDATE_SECRET", "")
    next_env = os.environ.get("NEXT_ENV", "")
    if not secret and next_env:
        secret = read_env_vals(next_env, ("REVALIDATE_SECRET",)).get("REVALIDATE_SECRET", "")
    if secret:
        c, b = req("POST", NEXT_BASE + "/api/revalidate", None, {"secret": secret, "slug": SLUG})
        print("  revalidate:", "OK" if c < 300 else "skipped (%s)" % c)
    else:
        print("  revalidate: skipped — rebuild/restart refreshes it, or set REVALIDATE_SECRET to force it")
    print("DONE  ->  /at/%s" % SLUG)


if __name__ == "__main__":
    main()
