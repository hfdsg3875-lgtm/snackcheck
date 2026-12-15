#!/usr/bin/env bash
# Starts Snack Check and gives you a temporary https link for your phone (Cloudflare Quick Tunnel).
# Usage:  bash start-phone-link.sh      Stop with Ctrl+C (the link stops working then).
set -e
cd "$(dirname "$0")"
mkdir -p tools
if ! command -v cloudflared >/dev/null 2>&1 && [ ! -x tools/cloudflared ]; then
  echo "Downloading cloudflared (one time, about 40 MB)..."
  curl -L -o tools/cloudflared https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64
  chmod +x tools/cloudflared
fi
CF=$(command -v cloudflared || echo tools/cloudflared)
PY=$( [ -x .venv/bin/python ] && echo .venv/bin/python || echo python3 )
$PY app.py &
APP=$!
trap 'kill $APP 2>/dev/null' EXIT
sleep 2
echo
echo "================================================================"
echo " Look below for a line with  https://....trycloudflare.com"
echo " Open that link on your phone, then add it to your Home Screen."
echo "================================================================"
echo
"$CF" tunnel --url http://localhost:8000
