#!/usr/bin/env bash
# Nightly backup of the Directus/offers MySQL database (task #14).
#
# Credentials are read from a root-only option file so NO password is stored in
# this script or in cron. Create it once (reuse the Directus DB creds):
#
#   sudo tee /root/.offers-backup.cnf >/dev/null <<'CNF'
#   [client]
#   user=YOUR_DB_USER
#   password=YOUR_DB_PASSWORD
#   CNF
#   sudo chmod 600 /root/.offers-backup.cnf
#
# Then add to root's crontab (3am daily):
#   0 3 * * * /opt/offerspages/ops/hardening/05-backup-offers-db.sh >> /var/log/offers-backup.log 2>&1
set -euo pipefail

DB="${DB:-ethnicet_offers}"
CNF="${CNF:-/root/.offers-backup.cnf}"
DEST="${DEST:-/var/backups/offers-db}"
RETAIN_DAYS="${RETAIN_DAYS:-14}"
STAMP="$(date +%F_%H%M)"

if [ ! -r "$CNF" ]; then
  echo "[$(date -Is)] ERROR: credentials file $CNF missing/unreadable. See header." >&2
  exit 1
fi

mkdir -p "$DEST"
OUT="$DEST/${DB}_${STAMP}.sql.gz"

echo "[$(date -Is)] Backing up '$DB' -> $OUT"
# --single-transaction: consistent InnoDB dump without locking the site.
mysqldump --defaults-extra-file="$CNF" \
  --single-transaction --quick --routines --triggers --events \
  "$DB" | gzip -c > "$OUT"

# Sanity-check the dump isn't empty/truncated.
if [ ! -s "$OUT" ] || [ "$(gzip -l "$OUT" | awk 'NR==2{print $2}')" -lt 1024 ]; then
  echo "[$(date -Is)] ERROR: backup looks empty — not pruning old backups." >&2
  exit 1
fi

# Prune backups older than RETAIN_DAYS.
find "$DEST" -name "${DB}_*.sql.gz" -mtime +"$RETAIN_DAYS" -delete

echo "[$(date -Is)] OK ($(du -h "$OUT" | cut -f1)). Kept last ${RETAIN_DAYS} days."
