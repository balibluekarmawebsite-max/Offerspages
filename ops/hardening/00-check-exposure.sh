#!/usr/bin/env bash
# Read-only check: are Directus (8055) / MySQL (3306) exposed to the internet?
# Safe to run anytime — changes nothing.
set -euo pipefail

echo "== Listening sockets for 8055 (Directus) and 3306 (MySQL) =="
if command -v ss >/dev/null 2>&1; then
  ss -tlnp 2>/dev/null | grep -E ':8055|:3306' || echo "  (nothing listening on those ports)"
else
  netstat -tlnp 2>/dev/null | grep -E ':8055|:3306' || echo "  (nothing listening on those ports)"
fi

echo
echo "How to read this:"
echo "  127.0.0.1:8055 / 127.0.0.1:3306  -> GOOD, localhost only."
echo "  0.0.0.0:8055   / 0.0.0.0:3306    -> EXPOSED on all interfaces (close it)."
echo "  <public-ip>:...                  -> EXPOSED on the public interface (close it)."
echo
echo "== Firewall status =="
if command -v ufw >/dev/null 2>&1; then
  ufw status verbose 2>/dev/null || echo "  (run with sudo to see ufw status)"
else
  echo "  ufw not installed — see 01-ufw-setup.sh"
fi

echo
echo "Tip: from your laptop (NOT this server) you can also test from outside with:"
echo "    nc -vz <server-ip> 8055    # 'succeeded' = exposed and reachable"
echo "    nc -vz <server-ip> 3306"
