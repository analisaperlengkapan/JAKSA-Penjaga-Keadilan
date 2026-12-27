#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) ROOT="$(cd "$ROOT" && pwd -W)" ;;
esac
VERSION="$(node -p "require('${ROOT}/package.json').version")"
ELECTRON_VERSION="$(node -p "require('${ROOT}/package.json').devDependencies.electron")"
PACKAGER="$ROOT/node_modules/@electron/packager/bin/electron-packager.mjs"
PYTHON="$(command -v python3 || command -v python || true)"
APP_DIR="$ROOT/desktop/build/app"
OUT_DIR="$ROOT/desktop/build/out"
BUNDLE="JAKSA-Penjaga-Keadilan-win32-x64"
ZIP="$ROOT/download/JAKSA-Penjaga-Keadilan-v${VERSION}-windows-x64.zip"

if [ ! -f "$PACKAGER" ]; then
  echo "Dependensi belum terpasang. Jalankan: npm install" >&2
  exit 1
fi

if [ -z "$PYTHON" ]; then
  echo "Python 3 diperlukan untuk membuat arsip ZIP." >&2
  exit 1
fi

rm -rf "$APP_DIR" "$OUT_DIR"
mkdir -p "$APP_DIR/js" "$OUT_DIR" "$ROOT/download"

cp "$ROOT/desktop/main.js" "$APP_DIR/main.js"
cp "$ROOT/desktop/icon.png" "$APP_DIR/icon.png"
cp "$ROOT/LICENSE" "$APP_DIR/LICENSE"
cp "$ROOT/NOTICE" "$APP_DIR/NOTICE"
cp "$ROOT/CONTENT-LICENSE.md" "$APP_DIR/CONTENT-LICENSE.md"
cat > "$APP_DIR/package.json" <<JSON
{
  "name": "jaksa-penjaga-keadilan",
  "productName": "JAKSA Penjaga Keadilan",
  "version": "${VERSION}",
  "description": "Visual novel edukasi tentang tugas dan fungsi Kejaksaan Republik Indonesia.",
  "main": "main.js",
  "author": "Irhas Abdul Rosyid",
  "license": "Apache-2.0"
}
JSON

for file in index.html classic.html vn.html styles.css vn.css unslop.css profile.css klasik.css pwa.css 404.html; do
  cp "$ROOT/$file" "$APP_DIR/$file"
done
cp "$ROOT"/js/*.js "$APP_DIR/js/"
cp -R "$ROOT/img" "$ROOT/fonts" "$APP_DIR/"

node "$PACKAGER" "$APP_DIR" "JAKSA-Penjaga-Keadilan" \
  --platform=win32 \
  --arch=x64 \
  --out="$OUT_DIR" \
  --overwrite \
  --asar \
  --prune=true \
  --electron-version="$ELECTRON_VERSION"

node "$ROOT/desktop/patch-exe.mjs" \
  "$OUT_DIR/$BUNDLE/JAKSA-Penjaga-Keadilan.exe" \
  "$ROOT/desktop/icon.ico" \
  "$VERSION"

"$PYTHON" - "$OUT_DIR/$BUNDLE" "$ZIP" <<'PY'
import hashlib
import os
import sys
import zipfile

source, target = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    for root, _, files in os.walk(source):
        for name in files:
            path = os.path.join(root, name)
            archive.write(path, os.path.relpath(path, os.path.dirname(source)))

digest = hashlib.sha256()
with open(target, 'rb') as archive:
    for chunk in iter(lambda: archive.read(1024 * 1024), b''):
        digest.update(chunk)

checksum = f'{digest.hexdigest()}  {os.path.basename(target)}\n'
with open(f'{target}.sha256', 'w', encoding='ascii') as output:
    output.write(checksum)

print(f'Windows : {target}')
print(f'SHA-256 : {digest.hexdigest()}')
print(f'Size    : {os.path.getsize(target)} bytes')
PY
