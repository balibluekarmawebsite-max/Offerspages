#!/usr/bin/env python3
"""Create (or refresh) the Botanist Ubud restaurant offers page in Directus.

Botanist is a restaurant (at Blue Karma Dijiwa Ubud), so this page is lighter
than the hotel pages: 4 buttons in 2 sections, no guest directory, custom SEO.
Structurally identical to the BKeto page (scripts/create-bketo-page.py).

The optional `meta_title` / `meta_description` fields on `pages` are ensured
here too (idempotent) in case this runs before the BKeto script.

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-botanist-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "botanist-ubud"

# --- Links provided by the client -------------------------------------------
RESERVE  = "https://www.chope.co/bali-restaurants/restaurant/botanist-restaurant-blue-karma-dijiwa-ubud"
WHATSAPP = "https://api.whatsapp.com/send/?phone=6281990071888"
KLOOK    = "https://www.klook.com/en-US/activity/113658-dining-and-cooking-class-experience-at-botanist-restaurant-ubud/"
MENU     = "https://bluekarmasecrets.dijiwasanctuaries.com/doc/botanist-menu"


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
        "slug": SLUG, "status": "published", "title": "Botanist", "subtitle": "Ubud",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "UBUD, BALI",
        "tagline": "Nourished by nature, in the heart of Ubud.",
        "logo": "/assets/blue-karma-mark.png",
        # Backdrop reuses the Blue Karma Dijiwa Ubud aerial (Botanist is at that
        # property). Swap for a dedicated Botanist photo when available.
        "backdrop": "/assets/ubud-aerial.webp",
        "footer_title": "A table in the garden",
        "footer_logo": None, "footer_caption": None,
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Botanist Ubud — Reservations, Menu & Offers in Ubud",
        "meta_description": "Nourished by nature in the heart of Ubud. Reserve your table, browse the menu and book dining & cooking-class experiences at Botanist Restaurant, Blue Karma Dijiwa Ubud.",
        "sections": [
            {"key": "reserve", "label": "RESERVE YOUR TABLE", "tag": "DINE WITH US"},
            {"key": "explore", "label": "TASTE & EXPLORE"},
        ],
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": WHATSAPP},
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/botanistubud/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/botanistubud"},
            {"type": "map", "label": "Find us on the map", "url": "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9"},
            {"type": "email", "label": "Email us", "url": "mailto:reservation@bluekarmasecrets.com"},
            {"type": "phone", "label": "Call us", "url": "tel:+6281990071888"},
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
        # RESERVE YOUR TABLE
        {"section": "reserve", "label": "Online Reservation", "subtitle": "Book your table in a few taps", "icon": "calendar", "url": RESERVE, "featured": True, "sort": 1, "active": True},
        {"section": "reserve", "label": "Chat with Us", "subtitle": "We would love to hear from you", "icon": "contact", "url": WHATSAPP, "sort": 2, "active": True},
        # TASTE & EXPLORE
        {"section": "explore", "label": "Our Menu", "subtitle": "Explore our dishes & drinks", "icon": "restaurant", "url": MENU, "sort": 1, "active": True},
        {"section": "explore", "label": "Klook", "subtitle": "Dining & cooking-class experiences", "icon": "experiences", "url": KLOOK, "sort": 2, "active": True},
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
