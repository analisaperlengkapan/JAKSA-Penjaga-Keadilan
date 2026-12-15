#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8000}"
HOST="${JAKSA_HOST:-127.0.0.1}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

if [ "$HOST" != "127.0.0.1" ] && [ "$HOST" != "localhost" ] && [ "$HOST" != "::1" ]; then
  echo "PERINGATAN: server terbuka ke jaringan (${HOST})." >&2
  echo "Hanya gunakan ini di jaringan tepercaya; repositori berisi konfigurasi lokal." >&2
fi

cd "$ROOT"
echo "JAKSA: Penjaga Keadilan — http://${HOST}:${PORT}"
exec python3 -m http.server "$PORT" --bind "$HOST"
