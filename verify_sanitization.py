#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Zero-dependency Sanitization & Strict CSP Verifier for the static showcase bundle.

Checks deployable showcase files for:
  1. Forbidden database / secret file extensions across the directory
  2. RFC 1918 private IPv4 literals (constructed programmatically to avoid self-match)
  3. Secret / private-key / API-token patterns
  4. Hashed real-organization / sensitive-keyword blocklist (no plaintext leak in script)
  5. External CDN / stylesheet / script / font references
  6. Strict CSP violations: inline event handlers (on*=) and inline style= / .style. usage

Usage:
  python3 docs/verify_sanitization.py          # Verify deployable showcase bundle
  python3 docs/verify_sanitization.py --all    # Also audit pre-existing files in docs/
"""

import argparse
import hashlib
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))

DEPLOY_FILES = (
    ".nojekyll",
    "index.html",
    "assets/css/showcase.css",
    "assets/js/showcase.js",
    "README_DEPLOY.md",
)

FORBIDDEN_EXTENSIONS = (
    ".db",
    ".db-wal",
    ".db-shm",
    ".sqlite",
    ".sqlite3",
    ".env",
    ".key",
    ".pem",
    ".pfx",
    ".p12",
    ".bak",
)

# SHA-256 (first 16 hex chars of lowercased UTF-8 token) blocklist of real org names
# found in internal workspace docs so zero plaintext sensitive names live in docs/.
BLOCKED_TERM_HASHES = frozenset({
    "d5a1f69e12717442",
    "4783918887716db2",
    "f54668e0c3d404ec",
    "c462049abcb06207",
    "c8ba42b7b69c3ad7",
    "fdca540a05c6443b",
    "615d6c37059b5b01",
    "210aa00491b09b08",
    "d80d2021c4437bf0",
    "e6667ca01e931156",
    "c4b2e60b898f423d",
    "0bbb1456a094e7cf",
    "745254abb47abba8",
    "bc540f13e4f086f0",
    "2d540d393e65647f",
    "9a52d908154e7285",
    "b40efc4d1b217ad7",
    "7cc58427eca17c7f",
    "201fd250022f1dc7",
    "f350d5adea2202c7",
})

# Build RFC 1918 private IPv4 regex dynamically
_IPV4_RE = re.compile(r"\b(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\b")
_SECRET_RES = (
    ("PRIVATE_KEY_HEADER", re.compile(r"-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----")),
    ("AWS_ACCESS_KEY", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("GITHUB_PAT", re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b")),
    ("OPENAI_KEY", re.compile(r"\bsk-[A-Za-z0-9]{20,}\b")),
    ("BEARER_LITERAL", re.compile(r"Authorization:\s*Bearer\s+[A-Za-z0-9._\-]{16,}", re.I)),
    ("PASSWORD_ASSIGN", re.compile(r"(?:password|passwd|secret_key|sso_secret)\s*[:=]\s*['\"][^'\"]{6,}['\"]", re.I)),
)
_INLINE_EVENT_RE = re.compile(r"<[a-zA-Z][^>]*\s+on[a-z]{3,16}\s*=", re.I)
_INLINE_STYLE_ATTR_RE = re.compile(r"<[a-zA-Z][^>]*\s+style\s*=", re.I)
_JS_STYLE_PROP_RE = re.compile(r"\.style\s*(?:\.|\[)")
_EXTERNAL_ASSET_RE = re.compile(
    r"(?:src|href)\s*=\s*['\"]https?://(?!(?:github\.com/|example\.com/|www\.w3\.org/))",
    re.I,
)
_CSS_EXT_URL_RE = re.compile(r"url\(\s*['\"]?https?://", re.I)
_WORD_RE = re.compile(r"[가-힣A-Za-z0-9_ ]{2,20}")
_TOKEN_RE = re.compile(r"[가-힣A-Za-z]+")


def is_private_rfc1918(o1, o2, o3, o4):
    nums = (int(o1), int(o2), int(o3), int(o4))
    if any(n > 255 for n in nums):
        return False
    a, b = nums[0], nums[1]
    if a == 10:
        return True
    if a == 172 and 16 <= b <= 31:
        return True
    if a == 192 and b == 168:
        return True
    return False


def scan_text(rel_path, content):
    findings = []
    ext = os.path.splitext(rel_path)[1].lower()

    # 1. Private IPv4 check
    for m in _IPV4_RE.finditer(content):
        if is_private_rfc1918(*m.groups()):
            findings.append((rel_path, "PRIVATE_IPV4", m.group(0)))

    # 2. Secret/Token patterns
    for label, rx in _SECRET_RES:
        for m in rx.finditer(content):
            findings.append((rel_path, label, m.group(0)[:40]))

    # 3. Hashed sensitive org/keyword check (token & 2-token bigram sliding window)
    tokens = _TOKEN_RE.findall(content)
    for i, tok in enumerate(tokens):
        low = tok.lower()
        h1 = hashlib.sha256(low.encode("utf-8")).hexdigest()[:16]
        if h1 in BLOCKED_TERM_HASHES:
            findings.append((rel_path, "BLOCKED_ORG_HASH", f"hash:{h1}"))
        if i + 1 < len(tokens):
            bg = f"{low} {tokens[i + 1].lower()}"
            h2 = hashlib.sha256(bg.encode("utf-8")).hexdigest()[:16]
            if h2 in BLOCKED_TERM_HASHES:
                findings.append((rel_path, "BLOCKED_ORG_HASH", f"hash:{h2}"))
        # Substring check for Korean composite words (4~8 chars)
        if any("\uac00" <= ch <= "\ud7a3" for ch in low) and len(low) >= 4:
            for length in (4, 5, 6, 7, 8):
                if len(low) >= length:
                    for j in range(len(low) - length + 1):
                        sub = low[j : j + length]
                        hs = hashlib.sha256(sub.encode("utf-8")).hexdigest()[:16]
                        if hs in BLOCKED_TERM_HASHES:
                            findings.append((rel_path, "BLOCKED_ORG_HASH", f"hash:{hs}"))

    # 4. Strict CSP & Zero-CDN checks on web files
    if ext in (".html", ".htm"):
        for m in _INLINE_EVENT_RE.finditer(content):
            findings.append((rel_path, "INLINE_EVENT_ATTR", m.group(0)[:60]))
        for m in _INLINE_STYLE_ATTR_RE.finditer(content):
            findings.append((rel_path, "INLINE_STYLE_ATTR", m.group(0)[:60]))
        for m in _EXTERNAL_ASSET_RE.finditer(content):
            findings.append((rel_path, "EXTERNAL_CDN_URL", m.group(0)[:80]))
    elif ext == ".js":
        for m in _INLINE_EVENT_RE.finditer(content):
            findings.append((rel_path, "JS_INLINE_EVENT", m.group(0)[:60]))
        for m in _INLINE_STYLE_ATTR_RE.finditer(content):
            findings.append((rel_path, "JS_INLINE_STYLE", m.group(0)[:60]))
        for m in _JS_STYLE_PROP_RE.finditer(content):
            findings.append((rel_path, "JS_STYLE_MUTATION", m.group(0)))
        for m in _EXTERNAL_ASSET_RE.finditer(content):
            findings.append((rel_path, "JS_EXTERNAL_URL", m.group(0)[:80]))
    elif ext == ".css":
        for m in _CSS_EXT_URL_RE.finditer(content):
            findings.append((rel_path, "CSS_EXTERNAL_URL", m.group(0)[:80]))

    return findings


def main():
    parser = argparse.ArgumentParser(description="Verify static showcase sanitization & Strict CSP")
    parser.add_argument("--all", action="store_true", help="Also scan all other files under docs/")
    args = parser.parse_args()

    findings = []
    # Check for forbidden DB/secret files anywhere inside docs/
    for root, _dirs, files in os.walk(HERE):
        for name in files:
            low = name.lower()
            if any(low.endswith(ext) for ext in FORBIDDEN_EXTENSIONS):
                rel = os.path.relpath(os.path.join(root, name), HERE)
                findings.append((rel, "FORBIDDEN_FILE_EXT", name))

    checked_files = []
    for rel in DEPLOY_FILES:
        full = os.path.join(HERE, rel)
        if not os.path.isfile(full):
            findings.append((rel, "MISSING_DEPLOY_FILE", rel))
            continue
        checked_files.append(rel)
        with open(full, "r", encoding="utf-8") as f:
            findings.extend(scan_text(rel, f.read()))

    if args.all:
        deploy_set = {os.path.normpath(p) for p in DEPLOY_FILES}
        deploy_set.add(os.path.normpath(os.path.basename(__file__)))
        for root, _dirs, files in os.walk(HERE):
            for name in files:
                full = os.path.join(root, name)
                rel = os.path.relpath(full, HERE)
                if os.path.normpath(rel) in deploy_set:
                    continue
                if os.path.splitext(name)[1].lower() in (".html", ".htm", ".js", ".css", ".md", ".txt", ".json"):
                    checked_files.append(rel)
                    try:
                        with open(full, "r", encoding="utf-8", errors="ignore") as f:
                            findings.extend(scan_text(rel, f.read()))
                    except OSError as exc:
                        findings.append((rel, "READ_ERROR", str(exc)))

    print(f"[verify_sanitization] Checked {len(checked_files)} file(s) under: {HERE}")
    if findings:
        print(f"[FAIL] Found {len(findings)} issue(s):")
        for rel, kind, detail in findings:
            print(f"  - {rel}: [{kind}] {detail}")
        return 1

    print("[PASS] 0 violations found (Private IP / Secrets / Org Keywords / DB files / Inline Events & Styles / External CDN).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
