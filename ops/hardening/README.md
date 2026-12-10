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

### 1. CSF firewall + LFD (this box has no firewall yet)

CSF (ConfigServer Security & Firewall) is the standard cPanel firewall. It gives
you default-deny inbound, knows cPanel's ports, and LFD adds brute-force banning
(SSH, mail, FTP) on top of cPHulk. It installs in **TESTING mode** so you can't
lock yourself out.

```bash
cd /usr/src && rm -f csf.tgz && wget https://download.configserver.com/csf.tgz
tar -xzf csf.tgz && cd csf && sh install.sh
```

After install:
- Confirm SSH port 22 is in `TCP_IN` (default yes) — **do not remove it.**
- Leave `8055`/`3306` **out** of `TCP_IN` (they're localhost-only now anyway).
- Keep `TESTING = 1`, run `csf -r`, open a NEW SSH session to confirm access,
  then set `TESTING = 0` in `/etc/csf/csf.conf` and `csf -r`.
- Manage it in WHM → "ConfigServer Security & Firewall".

### 2. SSH: key-based login only

Removes password brute-force entirely. **Only after** you've confirmed you can
SSH in with a key (WHM → "Manage root's SSH Keys" can generate/authorize one):

```bash
cp /opt/offerspages/ops/hardening/06-sshd-hardening.conf /etc/ssh/sshd_config.d/99-hardening.conf
sshd -t && systemctl reload sshd
```

> ⚠️ Lockout risk — this disables passwords. Test a new session before closing
> the current one. Undo: delete that file and `systemctl reload sshd`.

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

### 4. Secrets & CMS

- Ensure `/opt/offerspages/.env` has a strong `REVALIDATE_SECRET`
  (`openssl rand -hex 32`), not `change-me`, then `pm2 restart offerspages`.
- Directus admin: strong password + enable **2FA**. Keep Directus updated.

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
