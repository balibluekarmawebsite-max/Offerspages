#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Secrets master hub page in Directus.

This is the top-level brand landing page that links the whole collection:
the three Bali sanctuaries (Seminyak, Ubud, Village/Umalas) plus the Oracle
Yacht. Reuses the flagship Seminyak aerial as its backdrop.

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-blue-karma-secrets-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "blue-karma-secrets"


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

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Secrets",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "BALI, INDONESIA",
        "tagline": "Experience the essence of Bali.",
        "logo": "/assets/blue-karma-mark.png",
        # Flagship Seminyak aerial — the brand's signature pool-and-villa shot.
        "backdrop": "/assets/seminyak-pool.webp",
        "footer_title": "Bali, as a gentle exhale",
        "footer_logo": "/assets/dijiwa-logo.webp",
        "footer_caption": "A COLLECTION OF MEANINGFUL JOURNEYS",
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Blue Karma Secrets — Boutique Sanctuaries & Yacht in Bali (Seminyak, Ubud & Umalas)",
        "meta_description": "Blue Karma Secrets — a collection of boutique sanctuaries across Bali. Discover Blue Karma Seminyak, Ubud and Village (Umalas), set sail aboard the Oracle Yacht, and experience the essence of Bali.",
        "sections": [
            {"key": "stays", "label": "OUR SANCTUARIES", "tag": "STAY WITH US"},
            {"key": "sail", "label": "SET SAIL", "tag": "BEYOND BALI"},
        ],
        "social_links": [
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/bluekarmasecrets/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/bluekarmasecrets"},
            {"type": "email", "label": "Email us", "url": "mailto:reservation@bluekarmasecrets.com"},
        ],
    }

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
        print("  cleared old buttons for a clean rebuild")
    else:
        c, b = req("POST", BASE + "/items/pages", token, page)
        page_id = (b.get("data") or {}).get("id")
        if not page_id:
            print("  PAGE CREATE FAILED:", c, json.dumps(b)[:300]); sys.exit(1)
        print("  page created:", page_id)

    buttons = [
        # OUR SANCTUARIES
        {"section": "stays", "label": "Blue Karma Seminyak", "subtitle": "Our Seminyak sanctuary", "icon": "concierge", "url": "https://offers.bluekarmasecrets.com/at/bluekarmaseminyak", "sort": 1, "active": True},
        {"section": "stays", "label": "Blue Karma Ubud", "subtitle": "Our Ubud sanctuary", "icon": "concierge", "url": "https://offers.bluekarmasecrets.com/at/bluekarmaubud", "sort": 2, "active": True},
        {"section": "stays", "label": "Blue Karma Village", "subtitle": "Our Umalas village · One MICHELIN Key", "icon": "concierge", "url": "https://offers.bluekarmasecrets.com/at/bluekarmavillage", "sort": 3, "active": True},
        # SET SAIL
        {"section": "sail", "label": "Oracle Yacht", "subtitle": "Sail the Indonesian seas", "icon": "experiences", "url": "https://oracleyacht.com/", "sort": 1, "active": True},
    ]
    ok = 0
    for bt in buttons:
        bt["page"] = page_id
        c, b = req("POST", BASE + "/items/buttons", token, bt)
        if c < 300:
            ok += 1
        else:
            print("    button ERR:", bt["label"], c, json.dumps(b)[:200])
    print("  buttons created: %d/%d" % (ok, len(buttons)))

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
