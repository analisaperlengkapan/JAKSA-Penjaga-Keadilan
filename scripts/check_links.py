#!/usr/bin/env python3
"""Validate local links in the static site and the published APK checksum."""

from __future__ import annotations

import hashlib
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
HTML_FILES = ["index.html", "classic.html", "download.html", "vn.html", "404.html"]
SKIP_SCHEMES = {"http", "https", "mailto", "data", "javascript", "tel"}


class Links(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.items: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for key, value in attrs:
            if key in {"href", "src"} and value:
                self.items.append(value)


def local_path(url: str) -> Path | None:
    parsed = urlparse(url)
    if parsed.scheme in SKIP_SCHEMES or url.startswith("#"):
        return None
    path = unquote(parsed.path)
    if not path:
        return None
    return (ROOT / path.lstrip("/")).resolve()


def main() -> int:
    failures: list[str] = []

    for name in HTML_FILES:
        parser = Links()
        parser.feed((ROOT / name).read_text(encoding="utf-8"))
        for url in parser.items:
            target = local_path(url)
            if target and not target.exists():
                failures.append(f"{name}: missing local target {url}")

    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    for image in re.findall(r"!\[[^\]]*\]\(([^)]+)\)", readme):
        target = local_path(image)
        if target and not target.exists():
            failures.append(f"README.md: missing image {image}")

    download_page = (ROOT / "download.html").read_text(encoding="utf-8")
    apk_match = re.search(r'href="(download/[^"]+\.apk)"', download_page)
    sha_match = re.search(r"<code>([0-9a-f]{64})</code>", download_page)
    if apk_match and sha_match:
        apk = ROOT / apk_match.group(1)
        if not apk.exists():
            failures.append(f"download.html: APK not found: {apk_match.group(1)}")
        else:
            digest = hashlib.sha256(apk.read_bytes()).hexdigest()
            if digest != sha_match.group(1):
                failures.append("download.html: SHA-256 does not match the APK")

    if failures:
        print("Pemeriksaan gagal:")
        for item in failures:
            print(f"  - {item}")
        return 1

    print("Semua tautan lokal dan checksum APK valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
