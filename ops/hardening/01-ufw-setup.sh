#!/usr/bin/env bash
# Configure the ufw firewall: allow only SSH + HTTP + HTTPS inbound.
# Nginx -> Next.js (3000) and Nginx -> Directus (8055) use loopback, which ufw
# does not block, so proxied access keeps working.
#
#   ⚠️  Run as root/sudo. Keep your current SSH session OPEN and test a new one
#       before closing it. If you use a non-standard SSH port, change 22 below.
set -euo pipefail

SSH_PORT="${SSH_PORT:-22}"

if [ "$(id -u)" -ne 0 ]; then
  echo "Please run with sudo." >&2
  exit 1
fi

if ! command -v ufw >/dev/null 2>&1; then
  echo "Installing ufw..."
  apt-get update && apt-get install -y ufw
fi

# Allow management + web traffic FIRST (prevents lockout).
ufw allow "${SSH_PORT}"/tcp comment 'SSH'
ufw allow 80/tcp   comment 'HTTP'
ufw allow 443/tcp  comment 'HTTPS'

# Everything else inbound is denied; outbound stays open.
ufw default deny incoming
ufw default allow outgoing

# NOTE: we deliberately do NOT open 8055 (Directus) or 3306 (MySQL).
# They must remain private.

ufw --force enable
echo
ufw status verbose
echo
echo "Done. Now open a NEW SSH session and confirm you can still log in before"
echo "closing this one. To undo everything: sudo ufw disable"
