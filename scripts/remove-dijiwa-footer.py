#!/usr/bin/env python3
"""One-shot: remove the Dijiwa Sanctuaries footer logo (and its tagline caption)
from EVERY page in the live Directus.

Part of the Blue Karma rebrand away from Dijiwa Sanctuaries. Sets both
pages.footer_logo and pages.footer_caption to NULL on all rows, so no page
renders the old "/assets/dijiwa-logo.webp" mark or the
"A COLLECTION OF MEANINGFUL JOURNEYS" line any more. Idempotent — safe to re-run.

Talks to local Directus at 127.0.0.1:8055; admin creds from /opt/directus/.env.
Run on the server:   python3 scripts/remove-dijiwa-footer.py
"""
import re, json, sys, os, urllib.request, urllib.error

BASE = "http://127.0.0.1:8055"
DIRECTUS_ENV = "/opt/directus/.env"
NEXT_BASE = os.environ.get("NEXT_BASE", "http://127.0.0.1:3005")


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

    c, b = req("GET", BASE + "/items/pages?fields=id,slug,footer_logo,footer_caption&limit=-1", token)
    rows = b.get("data") if isinstance(b, dict) else None
    if rows is None:
        print("FETCH PAGES FAILED:", c, json.dumps(b)[:200]); sys.exit(1)

    changed = 0
    for row in rows:
        if row.get("footer_logo") or row.get("footer_caption"):
            c, _ = req("PATCH", BASE + "/items/pages/%s" % row["id"], token,
                       {"footer_logo": None, "footer_caption": None})
            tag = "cleared" if c < 300 else ("ERR %s" % c)
            print("  %-45s %s" % (row.get("slug"), tag))
            if c < 300:
                changed += 1
    print("Done. %d page(s) updated, %d total." % (changed, len(rows)))

    # Best-effort: nudge the frontend to revalidate everything now.
    secret = os.environ.get("REVALIDATE_SECRET", "")
    next_env = os.environ.get("NEXT_ENV", "")
    if not secret and next_env:
        secret = read_env_vals(next_env, ("REVALIDATE_SECRET",)).get("REVALIDATE_SECRET", "")
    if secret:
        for row in rows:
            req("POST", NEXT_BASE + "/api/revalidate", None, {"secret": secret, "slug": row.get("slug")})
        print("Requested revalidation for all pages.")
    else:
        print("Revalidate skipped — a frontend rebuild/restart (or the 60s ISR window) refreshes it.")


if __name__ == "__main__":
    main()
