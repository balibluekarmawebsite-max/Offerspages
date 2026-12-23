#!/usr/bin/env python3
"""Create (or refresh) the Blue Karma Secrets Restaurants hub page in Directus.

A dining collection hub that links the group's three restaurants: BKeto Bali
(Seminyak), Botanist (Ubud) and Hiiragi (Umalas, where Japan meets Peru). Each
button opens that restaurant's own offers page on this site. Same hub pattern as
scripts/create-blue-karma-secrets-page.py and create-blue-karma-secrets-spa-page.py.

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/create-bkrestaurants-page.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")
SLUG = "bkrestaurants"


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
    # Auth. The admin account has 2FA enabled, so a plain email+password login is
    # rejected with INVALID_OTP. Two supported ways in:
    #   1. Static token:  DIRECTUS_ADMIN_TOKEN=<token> python3 scripts/create-bkrestaurants-page.py
    #      (or an ADMIN_TOKEN=... line in /opt/directus/.env) — bypasses 2FA.
    #   2. One-time code: DIRECTUS_OTP=123456 python3 scripts/create-bkrestaurants-page.py
    #      (the current 6-digit code from your authenticator; it rotates every 30s).
    token = os.environ.get("DIRECTUS_ADMIN_TOKEN", "").strip() \
        or read_env_vals(DIRECTUS_ENV, ("ADMIN_TOKEN",)).get("ADMIN_TOKEN", "").strip()
    if token:
        print("Using static admin token.")
    else:
        env = read_env_vals(DIRECTUS_ENV, ("ADMIN_EMAIL", "ADMIN_PASSWORD"))
        body = {"email": env.get("ADMIN_EMAIL", ""), "password": env.get("ADMIN_PASSWORD", "")}
        otp = os.environ.get("DIRECTUS_OTP", "").strip()
        if otp:
            body["otp"] = otp
        c, b = req("POST", BASE + "/auth/login", body=body)
        token = (b.get("data") or {}).get("access_token") if isinstance(b, dict) else None
        if not token:
            code = None
            if isinstance(b, dict):
                code = ((b.get("errors") or [{}])[0].get("extensions") or {}).get("code")
            print("LOGIN FAILED:", c, json.dumps(b)[:200])
            if code == "INVALID_OTP" or (code == "INVALID_CREDENTIALS" and not otp):
                print("\nThe Directus admin has 2FA enabled. Re-run with the current 6-digit code,")
                print("e.g.:  DIRECTUS_OTP=123456 python3 scripts/create-bkrestaurants-page.py")
                print("(the code rotates every 30s, so run it promptly). Or use a static token:")
                print("       DIRECTUS_ADMIN_TOKEN=<token> python3 scripts/create-bkrestaurants-page.py")
            sys.exit(1)
        print("Logged in OK.")

    print("== ensure SEO override fields ==")
    ensure_field(token, "pages", "meta_title", "string", "input",
                 "SEO <title> override. Blank = auto ('<name> — Exclusive Offers & Guest Directory').")
    ensure_field(token, "pages", "meta_description", "text", "input-multiline",
                 "SEO meta + social description override. Blank = auto.")

    page = {
        "slug": SLUG, "status": "published", "title": "Blue Karma", "subtitle": "Restaurants",
        "brand_name": "BLUE KARMA", "brand_suffix": "SECRETS", "location": "BALI, INDONESIA",
        "tagline": "A seat at every table, across Bali.",
        "logo": "/assets/blue-karma-mark.png",
        # Reuse the BKeto restaurant hero as the dining-hub backdrop.
        "backdrop": "/assets/bketo-hero.webp",
        "footer_title": "A seat at our table",
        "footer_logo": None, "footer_caption": None,
        "theme_primary": None, "theme_bg": None,
        "meta_title": "Blue Karma Secrets Restaurants — BKeto, Botanist & Hiiragi | Dining in Bali",
        "meta_description": "Blue Karma Secrets dining collection — three restaurants across Bali. Reserve a table and explore the menus at BKeto Bali (Seminyak), Botanist (Ubud) and Hiiragi (Umalas).",
        "sections": [
            {"key": "restaurants", "label": "OUR RESTAURANTS", "tag": "DINE WITH US"},
        ],
        "social_links": [
            {"type": "whatsapp", "label": "WhatsApp", "url": "https://api.whatsapp.com/send/?phone=6281990071888"},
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
        # OUR RESTAURANTS
        {"section": "restaurants", "label": "BKeto Bali Restaurant", "subtitle": "Seminyak · Good food, beautiful moments", "icon": "restaurant", "url": "https://offers.bluekarmasecrets.com/at/bketo-bali", "sort": 1, "active": True},
        {"section": "restaurants", "label": "Botanist Restaurant Ubud", "subtitle": "Ubud · Nourished by nature", "icon": "restaurant", "url": "https://offers.bluekarmasecrets.com/at/botanist-ubud", "sort": 2, "active": True},
        {"section": "restaurants", "label": "Hiiragi Restaurant", "subtitle": "Umalas · Where Japan meets Peru", "icon": "restaurant", "url": "https://offers.bluekarmasecrets.com/at/hiiragi-fusion", "sort": 3, "active": True},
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
