# Server hardening — offers.bluekarmasecrets.com

Ready-to-run configs for the infrastructure layer. The app code is already
hardened (security headers + locked-down `/api/revalidate`); **this folder is
about the VPS**, which is where real DDoS / intrusion protection lives.

Run these on the server (`/opt/offerspages/ops/hardening/`) **in order**. Each
step is reversible and annotated. Read the ⚠️ warnings — a couple of steps can
lock you out of SSH if done carelessly.

> **Golden rule for every step below:** keep your current SSH session open and
> test the change in a *second*, new SSH session before you close the first.
> If something is wrong you still have the open session to undo it.

---

## 0. First: is anything exposed? (30 seconds, read-only)

```bash
bash /opt/offerspages/ops/hardening/00-check-exposure.sh
```

This tells you whether Directus (`8055`) and MySQL (`3306`) are listening on a
public interface. If they show `127.0.0.1` you're already good on that port; if
they show `0.0.0.0` or your public IP, the firewall step below closes them.

---

## 1. Firewall — `ufw` (biggest single win after Cloudflare)

Only SSH + HTTP + HTTPS should be reachable from the internet. Nginx talks to
Next.js and Directus over loopback, which `ufw` never blocks, so proxied access
keeps working.

```bash
sudo bash /opt/offerspages/ops/hardening/01-ufw-setup.sh
```

> ⚠️ **Lockout risk.** The script allows SSH (port 22) *before* enabling the
> firewall. If you use a non-standard SSH port, edit the script first. After it
> runs, open a new SSH session to confirm you can still get in.

After this, visiting `http://<server-ip>:8055` from outside will stop working —
that's the point. You'll reach Directus through its HTTPS URL
(`https://cms.bluekarmasecrets.com`) via nginx instead.

---

## 2. Bind Directus & MySQL to localhost (defense in depth)

The firewall already blocks these ports; binding to localhost closes them at
the app level too, so they're never public even if the firewall is ever off.

**Directus** — in `/opt/directus/.env` make sure:

```
HOST="127.0.0.1"
PORT=8055
```

Then `pm2 restart directus`. (Safe only because Directus is reached through
nginx at `cms.bluekarmasecrets.com`. If you currently open it at
`http://<ip>:8055` directly, set up the nginx vhost first — ask Claude.)

**MySQL** — confirm it listens on localhost only:

```bash
sudo grep -R bind-address /etc/mysql/ 2>/dev/null
```

It should be `127.0.0.1`. On Debian/Ubuntu that's the default. If it's
`0.0.0.0`, set `bind-address = 127.0.0.1` in
`/etc/mysql/mysql.conf.d/mysqld.cnf` and `sudo systemctl restart mysql`.

---

## 3. Cloudflare — DDoS absorption + free WAF (do this; it's the DDoS answer)

This is a dashboard task, not a script. Free plan is enough.

1. Add `bluekarmasecrets.com` to Cloudflare (free) and update the nameservers
   at your registrar.
2. DNS: point `offers` (and `cms`) at the server IP, **Proxy status = Proxied**
   (orange cloud). This hides your origin IP and puts Cloudflare's network in
   front of all traffic.
3. **SSL/TLS → Overview → Full (strict)** (you already have a Let's Encrypt
   cert on the origin, so this works).
4. **SSL/TLS → Edge Certificates →** turn on *Always Use HTTPS*.
5. **Security → WAF:** enable the Managed Ruleset. Turn on *Bot Fight Mode*.
6. **Security → Rate limiting:** add a rule, e.g. limit `/api/*` to ~30
   requests/min per IP.
7. After proxying is on, install the nginx real-IP config (step 4b) so your
   logs and rate limits see the real visitor IP, not Cloudflare's.

Optional hardening once Cloudflare is confirmed working: restrict the origin
firewall to accept 80/443 **only from Cloudflare's IP ranges** so attackers who
discover your IP can't bypass Cloudflare. Ask Claude for that ufw variant.

---

## 4. Nginx — rate limiting, body caps, real client IP

**4a. Rate-limit zones** — add the two `limit_*_zone` lines from
`02-nginx-security.conf` inside the top-level `http { }` block in
`/etc/nginx/nginx.conf`, then add the `limit_req` / `client_max_body_size`
lines into your `offers` server block (the file shows exactly where).

**4b. Real visitor IP behind Cloudflare** — copy `03-cloudflare-realip.conf` to
`/etc/nginx/conf.d/cloudflare-realip.conf`.

Then always test before reloading:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

> ⚠️ Never `reload` without `nginx -t` passing first — a syntax error can take
> the site down.

---

## 5. fail2ban — auto-ban SSH brute-force

```bash
sudo apt-get update && sudo apt-get install -y fail2ban
sudo cp /opt/offerspages/ops/hardening/04-fail2ban-jail.local /etc/fail2ban/jail.local
# EDIT the file first: put your own office/home IP in `ignoreip` so you can
# never lock yourself out.
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
```

---

## 6. SSH hardening (do last, carefully)

Only after you've confirmed **key-based login works** (you can SSH in without
typing a password):

```bash
sudo cp /opt/offerspages/ops/hardening/06-sshd-hardening.conf \
        /etc/ssh/sshd_config.d/99-hardening.conf
sudo sshd -t && sudo systemctl reload ssh
```

> ⚠️ **Lockout risk.** This disables password logins. If your SSH key isn't set
> up, you'll be locked out. Test a brand-new SSH session before closing your
> current one. To undo: delete that file and reload ssh.

---

## 7. Nightly database backup (task #14)

One-time setup of a credentials file (reuse the Directus DB creds):

```bash
sudo tee /root/.offers-backup.cnf >/dev/null <<'CNF'
[client]
user=YOUR_DB_USER
password=YOUR_DB_PASSWORD
CNF
sudo chmod 600 /root/.offers-backup.cnf
```

(Find `YOUR_DB_USER` / `YOUR_DB_PASSWORD` as `DB_USER` / `DB_PASSWORD` in
`/opt/directus/.env`.)

Test the script once, then add the cron job:

```bash
sudo bash /opt/offerspages/ops/hardening/05-backup-offers-db.sh
sudo crontab -l 2>/dev/null | { cat; echo "0 3 * * * /opt/offerspages/ops/hardening/05-backup-offers-db.sh >> /var/log/offers-backup.log 2>&1"; } | sudo crontab -
```

Backups land in `/var/backups/offers-db/`, gzip-compressed, kept 14 days.
Consider copying them off-server (e.g. `rclone` to object storage) for real
disaster recovery.

---

## 8. Ongoing hygiene

- `sudo apt-get update && sudo apt-get upgrade` regularly (enable
  `unattended-upgrades` for security patches).
- Keep Directus patched: it's the most exposed moving part. Watch its releases.
- Rotate the Directus admin password and **enable 2FA** on the admin user.
- Make sure `REVALIDATE_SECRET` in `/opt/offerspages/.env` is a strong random
  value (`openssl rand -hex 32`), not `change-me`.

## Priority order (if you only do some)

1. Cloudflare proxy (step 3) — DDoS.
2. `ufw` firewall (step 1) — closes exposed ports.
3. Bind Directus/MySQL to localhost (step 2).
4. Strong `REVALIDATE_SECRET` + Directus 2FA (step 8).
5. fail2ban + SSH hardening (steps 5–6).
6. Backups (step 7).
