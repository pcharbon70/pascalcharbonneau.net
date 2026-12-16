#!/usr/bin/env bash
# Renders scripts/og-image/template.html to public/og.png with headless Chrome.
set -euo pipefail

cd "$(dirname "$0")/../.."

chrome="${CHROME_PATH:-}"
if [ -z "$chrome" ]; then
  for candidate in google-chrome google-chrome-stable chromium chromium-browser; do
    if command -v "$candidate" >/dev/null 2>&1; then
      chrome="$candidate"
      break
    fi
  done
fi
if [ -z "$chrome" ]; then
  echo "No Chrome or Chromium found. Set CHROME_PATH to its location." >&2
  exit 1
fi

profile="$(mktemp -d)"
trap 'rm -rf "$profile"' EXIT

"$chrome" --headless=new --disable-gpu --hide-scrollbars --no-first-run \
  --force-device-scale-factor=1 --user-data-dir="$profile" \
  --window-size=1200,627 --screenshot="$PWD/public/og.png" \
  "file://$PWD/scripts/og-image/template.html" >/dev/null 2>&1

echo "Wrote public/og.png"
