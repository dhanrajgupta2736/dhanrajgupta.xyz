"""Mirror the legacy static apps (CredChain, GradeVault, SecureVault) from the
live dhanrajgupta.xyz deployment into public/, so the new Cloudflare Pages
deployment keeps serving them at the same URLs.

Cloudflare Pages quirks handled here:
  * The old deployment has no 404.html, so unknown paths return the root
    index.html with HTTP 200. Every 200 response is compared to the root page.
  * /name.html is 308-redirected to /name, and /dir is 308-redirected to /dir/.
  * Cloudflare Web Analytics injects its beacon <script> at the edge. It is
    stripped here so it isn't duplicated when the edge injects it again.

Usage (from the portfolio folder):  python scripts/mirror_legacy.py
"""

from __future__ import annotations

import hashlib
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import deque
from pathlib import Path

BASE = "https://dhanrajgupta.xyz"
OUT = Path(__file__).resolve().parent.parent / "public"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) legacy-mirror/1.0"

SEEDS = [
    "/credchain-issue",
    "/credchain-verify",
    "/credchain-config.js",
    "/GradeVault-index",
    "/GradeVault-login",
    "/GradeVault-faculty",
    "/GradeVault-student",
    "/securevault/",
]

# Paths owned by the new site; never mirror them.
SKIP = {"/", "/index.html", "/index", "/Dhanraj_Gupta_Resume.pdf"}

ASSET_EXT = (
    ".html", ".htm", ".js", ".mjs", ".css", ".json", ".png", ".jpg", ".jpeg",
    ".gif", ".svg", ".webp", ".ico", ".woff", ".woff2", ".ttf", ".pdf", ".txt",
)

BEACON_RE = re.compile(
    r"<script[^>]*static\.cloudflareinsights\.com/beacon[^>]*>\s*</script>", re.I
)
ATTR_RE = re.compile(r"""(?:src|href|action|data-src|poster)\s*=\s*["']([^"'<>]+)["']""", re.I)
CSS_URL_RE = re.compile(r"""url\(\s*["']?([^"')]+)["']?\s*\)""", re.I)
CSS_IMPORT_RE = re.compile(r"""@import\s+["']([^"']+)["']""", re.I)
JS_STR_RE = re.compile(r"""["'`]([^"'`\s<>]+?)["'`]""")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # urllib API
        return None


OPENER = urllib.request.build_opener(NoRedirect)


def fetch(path: str) -> tuple[int, bytes, str | None]:
    req = urllib.request.Request(BASE + path, headers={"User-Agent": UA})
    try:
        with OPENER.open(req, timeout=30) as resp:
            return resp.status, resp.read(), None
    except urllib.error.HTTPError as err:
        return err.code, b"", err.headers.get("Location")


def local_path(path: str) -> Path:
    clean = urllib.parse.unquote(path.split("?", 1)[0].split("#", 1)[0])
    if clean.endswith("/"):
        clean += "index.html"
    elif not Path(clean).suffix:
        clean += ".html"
    return OUT / clean.lstrip("/")


def extract_refs(path: str, body: bytes) -> set[str]:
    text = body.decode("utf-8", errors="replace")
    candidates: set[str] = set()
    candidates.update(ATTR_RE.findall(text))
    candidates.update(CSS_URL_RE.findall(text))
    candidates.update(CSS_IMPORT_RE.findall(text))
    for s in JS_STR_RE.findall(text):
        if s.lower().split("?", 1)[0].endswith(ASSET_EXT):
            candidates.add(s)

    refs: set[str] = set()
    for raw in candidates:
        raw = raw.strip()
        if not raw or "${" in raw or raw.startswith(("#", "data:", "mailto:", "tel:", "javascript:", "//")):
            continue
        absolute = urllib.parse.urljoin(BASE + path, raw)
        parsed = urllib.parse.urlparse(absolute)
        if parsed.netloc != urllib.parse.urlparse(BASE).netloc:
            continue
        if parsed.path in SKIP:
            continue
        refs.add(parsed.path)
    return refs


def main() -> int:
    status, root_body, _ = fetch("/")
    if status != 200:
        print(f"Root page returned {status}; aborting.")
        return 1
    fallback_hash = hashlib.sha256(root_body).hexdigest()

    queue = deque(SEEDS)
    seen: set[str] = set()
    saved: list[tuple[str, Path, int]] = []
    missing: list[str] = []

    while queue:
        path = queue.popleft()
        if path in seen or path in SKIP:
            continue
        seen.add(path)

        status, body, location = fetch(path)
        if status in (301, 302, 307, 308) and location:
            target = urllib.parse.urlparse(urllib.parse.urljoin(BASE + path, location)).path
            print(f"  {status} {path} -> {target}")
            queue.append(target)
            continue
        if status != 200:
            missing.append(f"{status} {path}")
            continue
        if hashlib.sha256(body).hexdigest() == fallback_hash:
            missing.append(f"fallback {path}")
            continue

        dest = local_path(path)
        if dest.suffix in (".html", ".htm"):
            text = body.decode("utf-8")
            text, n = BEACON_RE.subn("", text)
            body = text.encode("utf-8")
            if n:
                print(f"  stripped {n} edge beacon(s) from {path}")
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(body)
        saved.append((path, dest, len(body)))

        if dest.suffix in (".html", ".htm", ".js", ".mjs", ".css"):
            for ref in sorted(extract_refs(path, body)):
                if ref not in seen:
                    queue.append(ref)

    print("\nSaved:")
    for path, dest, size in saved:
        print(f"  {size:>8}  {path:<40} -> {dest.relative_to(OUT.parent)}")
    if missing:
        print("\nNot mirrored (missing or SPA fallback):")
        for item in missing:
            print(f"  {item}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
