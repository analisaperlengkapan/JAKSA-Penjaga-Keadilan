#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT/android"

VERSION="$(sed -n "s/.*versionName '\([^']*\)'.*/\1/p" app/build.gradle | head -1)"
APK_NAME="JAKSA-Penjaga-Keadilan-v${VERSION}.apk"

node "$ROOT/scripts/build-pwa.mjs" --periksa
./gradlew assembleRelease --no-daemon

mkdir -p "$ROOT/download"
cp app/build/outputs/apk/release/app-release.apk "$ROOT/download/$APK_NAME"
(cd "$ROOT/download" && sha256sum "$APK_NAME" > "$APK_NAME.sha256")

echo
echo "APK  : download/$APK_NAME"
echo "SHA  : $(cut -d' ' -f1 "$ROOT/download/$APK_NAME.sha256")"
echo "Size : $(wc -c < "$ROOT/download/$APK_NAME") bytes"
echo
echo "Perbarui versi, ukuran, dan SHA-256 di download.html bila perlu."
