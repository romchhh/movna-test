#!/bin/bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"

# Підтягуємо CRM_API_KEY з .env проєкту
if [ -f "$DIR/../.env" ]; then
  set -a
  # shellcheck disable=SC1091
  source "$DIR/../.env"
  set +a
fi

if [ -z "${CRM_API_KEY:-}" ]; then
  echo "ERROR: CRM_API_KEY is not set. Add it to ../.env or export it." >&2
  exit 1
fi

if [ -f "$DIR/myenv/bin/activate" ]; then
  # shellcheck disable=SC1091
  source "$DIR/myenv/bin/activate"
elif [ -f "/root/movna-test/crm_imtegration/myenv/bin/activate" ]; then
  # shellcheck disable=SC1091
  source /root/movna-test/crm_imtegration/myenv/bin/activate
fi

# Зупиняємо старий процес демона, якщо він уже запущений
pkill -f "/crm_imtegration/main.py" 2>/dev/null || true

mkdir -p "$DIR/logs"
nohup python3 "$DIR/main.py" >> "$DIR/logs/daemon.log" 2>&1 &
echo "Bot started (pid $!), log: $DIR/logs/daemon.log"
