#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8000}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

cd "$ROOT"
echo "JAKSA: Penjaga Keadilan — http://localhost:${PORT}"
exec python3 -m http.server "$PORT"
