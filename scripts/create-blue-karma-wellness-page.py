#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Wellness page in Directus.

Blue Karma Wellness is the group's WELLNESS HUB spanning the Ubud and Umalas
studios (not a single property/outlet). It carries more buttons than the other
pages, organised into four sections:
  - BOOK & EVENTS      (WhatsApp booking + Eventbrite calendars)
  - PROGRAMS & HEALING (programs, healing, sacred experiences, elixirs, spas)
  - RETREATS & VENUES  (host-a-retreat, venue rental)
  - FIND US            (Ubud + Umalas map pins)

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-blue-karma-wellness-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "blue-karma-wellness"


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


def ensure_icon_choice(token, value, text):
    """Best-effort: add a new value to buttons.icon's dropdown choices so content
    editors see it in the Directus admin. Never fatal — the frontend renders the
    icon from the stored string regardless of whether the choice is listed."""
    try:
        c, b = req("GET", BASE + "/fields/buttons/icon", token)
        if c != 200:
            return
        meta = (b.get("data") or {}).get("meta") or {}
        opts = meta.get("options") or {}
        choices = opts.get("choices")
        if not isinstance(choices, list):
            return  # not a select interface — nothing to sync
        if any(isinstance(ch, dict) and ch.get("value") == value for ch in choices):
            print("  icon choice '%s' already present" % value); return
        choices.append({"text": text, "value": value})
        opts["choices"] = choices
        c, _ = req("PATCH", BASE + "/fields/buttons/icon", token, {"meta": {"options": opts}})
        print("  icon choice '%s':" % value, "added" if c < 300 else "skipped (%s)" % c)
    except Exception as e:
        print("  icon choice '%s': skipped (%s)" % (value, e))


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

    print("== ensure 'map' icon choice (for the Visit-us pins) ==")
    ensure_icon_choice(token, "map", "Map pin")

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Wellness",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "UBUD & UMALAS, BALI",
        "tagline": "Bali's sanctuary for reconnection and renewal.",
        "logo": "/assets/blue-karma-mark.png",
        # Brass anjali-mudra (praying hands) incense burner — warm, meditative.
        "backdrop": "/assets/blue-karma-wellness-hero.webp",
        "footer_title": "Begin your healing journey",
        "footer_logo": None, "footer_caption": None,
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Blue Karma Wellness — Yoga, Healing, Retreats & Events in Ubud & Umalas, Bali",
        "meta_description": "Blue Karma Wellness — Bali's sanctuary for reconnection and renewal. Join yoga, sound healing, reiki and detox retreats at our Ubud and Umalas studios, book wellness events, explore our healing programs and elixir menu, or host your retreat with us.",
        "sections": [
            {"key": "reserve", "label": "BOOK & EVENTS", "tag": "JOIN US"},
            {"key": "explore", "label": "PROGRAMS & HEALING"},
            {"key": "partner", "label": "RETREATS & VENUES", "tag": "WITH US"},
            {"key": "visit", "label": "FIND US"},
        ],
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": "https://api.whatsapp.com/send/?phone=6281990071888"},
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/bluekarmawellness/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/bluekarmasecretswellness"},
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
        # BOOK & EVENTS
        {"section": "reserve", "label": "Book Now via WhatsApp", "subtitle": "Reserve your session or program", "icon": "contact", "url": "https://api.whatsapp.com/send/?phone=6281990071888", "featured": True, "sort": 1, "active": True},
        {"section": "reserve", "label": "Our Wellness Events — Ubud", "subtitle": "What's on at our Ubud studio", "icon": "calendar", "url": "https://www.eventbrite.co.uk/o/bk-wellness-studio-ubud-by-blue-karma-secrets-121518383676", "sort": 2, "active": True},
        {"section": "reserve", "label": "Our Wellness Events — Umalas", "subtitle": "What's on at our Umalas studio", "icon": "calendar", "url": "https://www.eventbrite.co.uk/o/bk-wellness-studio-umalas-by-blue-karma-secrets-121518379648", "sort": 3, "active": True},
        # PROGRAMS & HEALING
        {"section": "explore", "label": "Discover our Wellness Programs", "subtitle": "Retreats, detox & renewal journeys", "icon": "sparkles", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-healing-programs", "sort": 1, "active": True},
        {"section": "explore", "label": "Explore our Healing Sessions", "subtitle": "Reiki, sound healing & energy work", "icon": "spa", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-healing-paths", "sort": 2, "active": True},
        {"section": "explore", "label": "Sacred Bali Experiences", "subtitle": "Ceremonies, rituals & sacred journeys", "icon": "experiences", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/sacred-bali-experiences-catalogue", "sort": 3, "active": True},
        {"section": "explore", "label": "Our Elixir & Wellness Drinks", "subtitle": "Tonics, elixirs & healthy sips", "icon": "restaurant", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/elixir-menu", "sort": 4, "active": True},
        {"section": "explore", "label": "Blue Karma SPAs", "subtitle": "Discover our spa sanctuaries", "icon": "concierge", "url": "https://offers.bluekarmasecrets.com/at/blue-karma-secrets-spa", "sort": 5, "active": True},
        # RETREATS & VENUES
        {"section": "partner", "label": "Host your Retreat with Us", "subtitle": "Partner with us for your retreat", "icon": "concierge", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-retreat-host", "sort": 1, "active": True},
        {"section": "partner", "label": "Venue Rental", "subtitle": "Spaces for events & gatherings", "icon": "globe", "url": "https://bluekarmasecrets.dijiwasanctuaries.com/doc/blue-karma-wellness-venue-rental", "sort": 2, "active": True},
        # FIND US
        {"section": "visit", "label": "Visit us in Ubud", "subtitle": "Find our Ubud studio on the map", "icon": "map", "url": "https://share.google/7vjORXs5OYldrdgef", "sort": 1, "active": True},
        {"section": "visit", "label": "Visit us in Umalas", "subtitle": "Find our Umalas studio on the map", "icon": "map", "url": "https://share.google/F2Q7Nf0KItZsNod46", "sort": 2, "active": True},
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
