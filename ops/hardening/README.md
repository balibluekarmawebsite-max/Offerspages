# Server hardening — offers.bluekarmasecrets.com (cPanel/WHM server)

This box is a **cPanel/WHM** node (Apache `httpd` on 80/443, cPHulk, exim/dovecot
mail, PowerDNS, PostgreSQL + MySQL). It runs the website **and** company mail
**and** DNS — so firewall/security is done the cPanel way (CSF + cPHulk + WHM),
**not** with bare-VPS tools like `ufw`/`fail2ban`/nginx.

Run commands as root over SSH from `/opt/offerspages/ops/hardening/`.

> **Golden rule:** for anything touching SSH or the firewall, keep your current
> SSH session open and test a *second* new session before closing it.

---

## ✅ Already done (verified)

| Area | Change | Verify |
|---|---|---|
| App security headers | HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP; `X-Powered-By` off | `curl -sI https://offers.bluekarmasecrets.com/at/bluekarmaseminyak` |
| Revalidate endpoint | Timing-safe secret, fail-closed, size cap, slug validation | — |
| **Directus** | `HOST="127.0.0.1"` in `/opt/directus/.env` → binds to localhost | `ss -tlnp \| grep 8055` → `127.0.0.1:8055` |
| **MySQL** | `bind-address=127.0.0.1` in `/etc/my.cnf` → binds to localhost | `ss -tlnp \| grep 3306` → `127.0.0.1:3306` |
| **CSF firewall + LFD** | Installed `cpanel-csf`; `TESTING=0`; port 26 added; LFD auto-bans brute-force | `csf -v`; `systemctl is-active lfd` |
| **Key-only SSH** | `99-hardening.conf`: `PasswordAuthentication no` + `PermitRootLogin prohibit-password` | `sshd -T \| grep passwordauth` → `no` |
| **Revalidate secret + CMS 2FA** | Strong `REVALIDATE_SECRET` in `.env.local`; Directus admin 2FA enabled | — |

Directus (`8055`) and MySQL (`3306`) were listening on `0.0.0.0` with **no
firewall** (iptables INPUT policy ACCEPT). They are now localhost-only, so they
can't be reached from the internet at all. Apache still proxies the CMS over
loopback (`cms*.bluekarmasecrets.com → 127.0.0.1:8055`) and local apps reach
MySQL over `127.0.0.1`, so nothing user-facing changed.

**Revert if ever needed**

```bash
sed -i '/^HOST="127.0.0.1"$/d' /opt/directus/.env && pm2 restart directus
```

```bash
cp /etc/my.cnf.bak.* /etc/my.cnf && /scripts/restartsrv_mysql
```

---

## ⬜ Recommended next steps (in priority order)

### 1. CSF firewall + LFD — ✅ DONE

The original ConfigServer shut down (Aug 2025) and `download.configserver.com`
is gone — do **not** use that download. On cPanel, install cPanel's maintained
fork from its own repo instead:

```bash
yum info cpanel-csf         # confirm available
yum install cpanel-csf -y   # installs in TESTING mode; auto-whitelists your SSH IP
```

What we configured on this server:
- Added port **26** (exim alt submission) to `TCP_IN`. Left `8055`, `3306`,
  `3000`, `3005`, `111` blocked — Directus/MySQL are localhost-only and the Next
  app ports are reached via Apache. DNS is safe (`53` is in `TCP_IN` and `UDP_IN`).
- Verified services, then set `TESTING = 0` and reloaded (`csf -r`).
- `lfd` ends up `active`. Gotcha: its *first* start can be KILLed by a systemd
  timeout while it downloads the GeoIP country DB — just re-run `csf -e` once the
  DB is cached (or raise `TimeoutStartSec` in the lfd unit).
- Manage in WHM → Plugins → "ConfigServer Security & Firewall".

Handy: `csf -e` enable · `csf -x` emergency disable/flush · `csf -g <ip>` why an
IP is blocked · `csf -a <ip>` allow · `csf -d <ip>` deny · `csf -t` temp blocks.

### 2. SSH: key-based login only — ✅ DONE

Password SSH is off; root logs in by key only. What we did:
- On the Mac: `ssh-keygen -t ed25519`, then `ssh-copy-id root@server.bluekarmasecrets.com`.
- On the server: created `/etc/ssh/sshd_config.d/99-hardening.conf` with
  `PasswordAuthentication no` + `PermitRootLogin prohibit-password`, then
  `sshd -t && systemctl reload sshd`.
- Verified: key login works; forcing password → `Permission denied (publickey,...)`.

> Undo (from an open session): `rm /etc/ssh/sshd_config.d/99-hardening.conf && systemctl reload sshd`.
> macOS tip: `ssh-add --apple-use-keychain ~/.ssh/id_ed25519` stores the passphrase so logins don't prompt.

### 3. Cloudflare for the website (DDoS + WAF)

A single server can't absorb a real DDoS; Cloudflare can. cPanel-specific notes:
- Move the domain's DNS to Cloudflare, then set **only the web records**
  (`offers`, `cmsoffers`, `@`, `www`) to **Proxied** (orange cloud).
- Keep **mail records DNS-only** (grey cloud): `mail`, `smtp`, `imap`, `pop`,
  `autodiscover`, and the `MX`. Cloudflare does not proxy mail.
- SSL/TLS mode = **Full (strict)** — your cPanel AutoSSL cert on the origin
  makes this work.
- Turn on *Always Use HTTPS*, the Managed WAF ruleset, and a rate-limit rule on
  `/api/*`.
- Note: because mail/DNS records stay unproxied, your origin IP is still
  discoverable — so also do step 1 (CSF) rather than relying on Cloudflare to
  hide the server.

### 4. Secrets & CMS — ✅ DONE

- `REVALIDATE_SECRET` in `/opt/offerspages/.env.local` is a strong value (not
  `change-me`). Note: real config lives in `.env.local`, which Next.js loads
  ahead of `.env`. To rotate: `openssl rand -hex 32` → update `.env.local` →
  `pm2 restart offerspages`.
- Directus admin **2FA enabled**. Keep the admin password strong/unique and
  Directus patched.

### 5. Backups

- cPanel likely has its own backups (WHM → Backup Configuration) — confirm
  they're on and include the `ethnicet_offers` database.
- Optional app-level nightly dump: `05-backup-offers-db.sh` (see its header for
  the one-time credentials-file setup and cron line).

### 6. Updates

- WHM keeps cPanel + Apache/PHP (EA4) patched. Keep automatic security updates
  on (WHM → "Update Preferences").
- Node apps (Directus, offerspages, market-analytics) are updated by hand —
  watch Directus releases especially.

---

## Scripts in this folder

| File | Use |
|---|---|
| `00-check-exposure.sh` | Read-only: shows which ports listen publicly vs localhost |
| `05-backup-offers-db.sh` | Nightly `mysqldump` of `ethnicet_offers` (creds from a root-only file; no secrets in repo) |
| `06-sshd-hardening.conf` | Key-only SSH config (apply per step 2, with care) |

## Priority recap

1. ✅ Directus + MySQL bound to localhost (done)
2. CSF firewall + LFD
3. Key-only SSH
4. Cloudflare for the website
5. Strong `REVALIDATE_SECRET` + Directus 2FA
6. Backups + updates
