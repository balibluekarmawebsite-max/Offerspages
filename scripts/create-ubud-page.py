#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Ubud offers page + its 10 buttons in Directus.

Idempotent: safe to re-run. Upserts the page by slug and rebuilds its buttons,
so editing a URL below and re-running always converges to the same clean state.

Talks to the local Directus at 127.0.0.1:8055; reads admin creds from
/opt/directus/.env. Then best-effort triggers on-demand ISR revalidation of
/at/bluekarmaubud (a build+restart of the frontend also refreshes it).

Run on the server:   python3 scripts/create-ubud-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"            # local Directus
DIRECTUS_ENV = "/opt/directus/.env"       # admin creds live here
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")  # the Next app
SLUG = "bluekarmaubud"

# --- Links provided by the client -------------------------------------------
DIRECTORY = "/books/guest-directory-ubud/index.html"
WELLNESS  = "https://offers.dijiwasanctuaries.com/at/blue-karma-wellness/"   # placeholder; to be swapped later
CONCIERGE = "https://bluekarmaubud.gokai.co/"
BOOK      = "https://booking.dijiwasanctuaries.com/en/offers?hotel=BKUB&utm_source=bkroomqr"
DEAL      = "https://booking.dijiwasanctuaries.com/en/offers_promo?hotel=BKUB&room_id=RYV&rt=&utm_source=bkroomqr"
WHATSAPP  = "https://api.whatsapp.com/send/?phone=6281990071888"
WEBSITE   = "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmaubud"
BOTANIST  = "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmaubud/facility/botanist-restaurant-ubud"
BAMBOO    = "https://bluekarmasecrets.dijiwasanctuaries.com/at/bluekarmaubud/facility/flying-bamboo-spa"
MAGAZINE  = "https://bluekarmasecrets.dijiwasanctuaries.com/magazine"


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


def main():
    env = read_env_vals(DIRECTUS_ENV, ("ADMIN_EMAIL", "ADMIN_PASSWORD"))
    c, b = req("POST", BASE + "/auth/login",
               body={"email": env.get("ADMIN_EMAIL", ""), "password": env.get("ADMIN_PASSWORD", "")})
    token = (b.get("data") or {}).get("access_token") if isinstance(b, dict) else None
    if not token:
        print("LOGIN FAILED:", c, json.dumps(b)[:200]); sys.exit(1)
    print("Logged in OK.")

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Ubud",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "UBUD, BALI",
        "tagline": "Where the jungle breathes a little slower.",
        "logo": "/assets/blue-karma-mark.png", "backdrop": "/assets/ubud-aerial.webp",
        "footer_title": "Stay a little closer",
        "footer_logo": None, "footer_caption": None,       # no Dijiwa footer logo (matches Seminyak now)
        "theme_primary": None, "theme_bg": None,           # default gold/navy theme (same as Seminyak)
        "sections": [
            {"key": "featured", "label": "A STAY TO REMEMBER", "tag": "EXCLUSIVE TO YOU"},
            {"key": "guest", "label": "MAKE YOURSELF AT HOME"},
            {"key": "discover", "label": "A LITTLE MORE TO DISCOVER"},
        ],
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": WHATSAPP},
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/bluekarmaubud/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/bluekarmaubud.official/"},
            {"type": "map", "label": "Find us on the map", "url": "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9"},
            {"type": "email", "label": "Email us", "url": "mailto:reservation@bluekarmasecrets.com"},
            {"type": "phone", "label": "Call us", "url": "tel:+623619081383"},
        ],
    }

    # Upsert page by slug.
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
        # A STAY TO REMEMBER
        {"section": "featured", "label": "Book Direct & Save More", "subtitle": "Your next escape, with exclusive benefits", "icon": "calendar", "url": BOOK, "featured": True, "sort": 1, "active": True},
        {"section": "featured", "label": "Limited Time Deal", "subtitle": "Discover our latest exclusive offers", "icon": "sparkles", "url": DEAL, "sort": 2, "active": True},
        # MAKE YOURSELF AT HOME
        {"section": "guest", "label": "Guest Directory", "subtitle": "The little details of your stay", "icon": "book", "url": DIRECTORY, "sort": 1, "active": True},
        {"section": "guest", "label": "Mobile Concierge", "subtitle": "A personal touch, wherever you are", "icon": "concierge", "url": CONCIERGE, "sort": 2, "active": True},
        {"section": "guest", "label": "Contact Us", "subtitle": "We would love to hear from you", "icon": "contact", "url": WHATSAPP, "sort": 3, "active": True},
        {"section": "guest", "label": "Visit Our Website", "subtitle": "Step inside our Ubud sanctuary", "icon": "globe", "url": WEBSITE, "sort": 4, "active": True},
        # A LITTLE MORE TO DISCOVER
        {"section": "discover", "label": "Botanist Restaurant Ubud", "subtitle": "Good food. Beautiful moments.", "icon": "restaurant", "url": BOTANIST, "sort": 1, "active": True},
        {"section": "discover", "label": "Flying Bamboo Spa", "subtitle": "A moment to restore and reconnect", "icon": "spa", "url": BAMBOO, "sort": 2, "active": True},
        {"section": "discover", "label": "Wellness Experiences", "subtitle": "Find your own rhythm in Bali", "icon": "experiences", "url": WELLNESS, "sort": 3, "active": True},
        {"section": "discover", "label": "Read Our Magazine", "subtitle": "Stories from our world", "icon": "magazine", "url": MAGAZINE, "sort": 4, "active": True},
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
