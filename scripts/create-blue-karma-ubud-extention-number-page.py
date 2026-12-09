#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Ubud in-room extension directory in Directus.

A non-interactive reference card: every tile is display-only (no link, no
chevron) and shows a phone extension number in a badge. A guest reads it from
the telephone in their room. Slug keeps the original (misspelled "extention")
URL from the old Dijiwa site so existing QR codes / printed links keep working.

This also ensures two new OPTIONAL button columns exist in Directus:
  - buttons.display  (boolean)  -> render as a non-clickable info tile
  - buttons.value    (string)   -> the number/text shown in the right-hand badge
Existing pages/buttons are untouched (both fields are nullable + optional).

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-blue-karma-ubud-extention-number-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "blue-karma-ubud-extention-number"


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


def ensure_field(token, collection, field, ftype, interface, note, schema=None):
    """Create an optional nullable field on a collection if it doesn't exist."""
    c, _ = req("GET", BASE + "/fields/%s/%s" % (collection, field), token)
    if c == 200:
        print("  field exists: %s.%s" % (collection, field)); return
    payload = {"field": field, "type": ftype,
               "meta": {"interface": interface, "note": note, "width": "full"},
               "schema": schema or {}}
    c, b = req("POST", BASE + "/fields/%s" % collection, token, payload)
    print("  field %s.%s:" % (collection, field), "created" if c < 300 else "ERR " + json.dumps(b)[:200])


def ensure_icon_choice(token, value, label):
    """Best-effort: add an icon option to the buttons.icon dropdown choices."""
    c, b = req("GET", BASE + "/fields/buttons/icon", token)
    if c != 200:
        return
    meta = (b.get("data") or {}).get("meta") or {}
    opts = meta.get("options") or {}
    choices = opts.get("choices") or []
    if any((ch.get("value") == value) for ch in choices):
        return
    choices.append({"text": label, "value": value})
    opts["choices"] = choices
    req("PATCH", BASE + "/fields/buttons/icon", token, {"meta": {"options": opts}})
    print("  icon choice added:", value)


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

    print("== ensure display-tile button fields ==")
    ensure_field(token, "buttons", "display", "boolean", "boolean",
                 "Non-clickable info tile (no link, no chevron). Pair with 'value'. E.g. a phone extension.",
                 schema={"default_value": False})
    ensure_field(token, "buttons", "value", "string", "input",
                 "Right-hand badge text on a display tile (e.g. an extension number like '120').")
    ensure_icon_choice(token, "phone", "Phone")

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Ubud",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "UBUD, BALI",
        "tagline": "Using the telephone in your room, you may reach:",
        "logo": "/assets/blue-karma-mark.png",
        "backdrop": "/assets/ubud-extension-hero.webp",
        "footer_title": "Stay a little closer",
        "footer_logo": None, "footer_caption": None,
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Blue Karma Ubud — In-Room Telephone Extensions",
        "meta_description": "Dial from the telephone in your room. In-room extension directory for Blue Karma Ubud — front office, restaurant and guest services at your fingertips.",
        "sections": [
            {"key": "service", "label": "AT YOUR SERVICE"},
        ],
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": "https://api.whatsapp.com/send/?phone=6281990071888"},
            {"type": "instagram", "label": "Instagram", "url": "https://www.instagram.com/bluekarmaubud/"},
            {"type": "facebook", "label": "Facebook", "url": "https://www.facebook.com/bluekarmaubud.official/"},
            {"type": "map", "label": "Find us on the map", "url": "https://maps.app.goo.gl/PR69y7W5SoPBeGVJ9"},
            {"type": "email", "label": "Email us", "url": "mailto:reservation@bluekarmasecrets.com"},
            {"type": "phone", "label": "Call us", "url": "tel:+623619081383"},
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

    # Display-only tiles: no url, display=True, number in `value`.
    # NOTE: only two extensions are confirmed from the room-phone card. Add the
    # rest here (label / subtitle / icon / value) once the full list is known.
    buttons = [
        {"section": "service", "label": "Front Office", "subtitle": "Reception & guest services", "icon": "concierge", "display": True, "value": "0", "sort": 1, "active": True},
        {"section": "service", "label": "Restaurant", "subtitle": "Dining, room service & reservations", "icon": "restaurant", "display": True, "value": "120", "sort": 2, "active": True},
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
