# Deploy guide — Offers pages

Quick runbook for publishing changes to **offers.bluekarmasecrets.com**.

> **Where the project lives on the server:** `/opt/offerspages`
> (Not in your home folder — always use the full path.)
> The pm2 app name is **`offerspages`** (lowercase). The folder is `/opt/offerspages`.

---

## 1. Every deploy (any code or photo change)

From the server, run:

```bash
cd /opt/offerspages && git pull && npm run build && pm2 restart offerspages
```

This pulls the latest code, rebuilds the site, and restarts it.

Watch for `✓ Compiled successfully` and the pm2 table showing `offerspages … online`.

---

## 2. Extra step for a NEW page (first time only)

The live site reads each page's content (title, buttons, photo pointer, social
links) from **Directus** — not from the build. So a brand-new page needs its
Directus row created **once**, by running its script **after** step 1:

```bash
cd /opt/offerspages && python3 scripts/create-<page-name>-page.py
```

Examples:

```bash
cd /opt/offerspages && python3 scripts/create-blue-karma-wellness-page.py
cd /opt/offerspages && python3 scripts/create-blue-karma-secrets-page.py
```

**Success looks like:**

```
Logged in OK.
  page created: <id>          <-- first run (new page)
  buttons created: 4/4
DONE  ->  /at/<slug>
```

- `page created` = brand-new row made. `page updated` = row already existed and
  was refreshed (safe to re-run any time).
- `buttons created: N/N` = all buttons went in. If you see `button ERR` or
  `LOGIN FAILED`, something's wrong — send the output to Claude.

> **Symptom:** a new page shows the **"Not here / Page unavailable"** screen.
> **Cause:** step 2 wasn't run yet (the Directus row doesn't exist).
> **Fix:** run the page's `create-...-page.py` script.

---

## 3. Content-only changes (no new page)

- **Swapped a photo but kept the same filename** → just step 1 (build + restart).
  No script needed. If your browser still shows the old image, hard-refresh:
  **Ctrl + Shift + R** (Windows) / **Cmd + Shift + R** (Mac).
- **Edited text, buttons, or links inside Directus admin** → changes appear on
  their own within ~60 seconds (no build needed).

---

## 4. Troubleshooting

**Lost the project folder?** Ask pm2 where it runs the app:

```bash
pm2 info offerspages | grep -i cwd
```

The `exec cwd` line is your project folder (`/opt/offerspages`).

**Check it's running / see errors:**

```bash
pm2 info offerspages
pm2 logs offerspages --lines 50
```

**One-liner that finds the folder and deploys automatically** (handy if you
forget the path):

```bash
DIR=$(pm2 jlist | python3 -c "import sys,json
for p in json.load(sys.stdin):
    if p['name']=='offerspages': print(p['pm2_env']['pm_cwd'])")
cd "$DIR" && git pull && npm run build && pm2 restart offerspages
```

---

## TL;DR

| What changed | What to run |
|---|---|
| **New page** | `cd /opt/offerspages && git pull && npm run build && pm2 restart offerspages` → then `python3 scripts/create-<name>-page.py` |
| **Code / photo (same filename)** | `cd /opt/offerspages && git pull && npm run build && pm2 restart offerspages` |
| **Text/buttons edited in Directus** | nothing — auto-updates in ~60s |
