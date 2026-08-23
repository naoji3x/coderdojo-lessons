#!/usr/bin/env bash
set -euo pipefail

DIRS=(
  /home/node/.claude
  /home/node/.codex
  /home/node/.copilot
  /home/node/.config/git
  /home/node/.config/gh
)

sudo mkdir -p /home/node/.config
for d in "${DIRS[@]}"; do
  sudo mkdir -p "$d"
  sudo chown -R node:node "$d"
done

chmod 755 /home/node/.config
chmod 700 /home/node/.claude /home/node/.codex /home/node/.copilot /home/node/.config/git /home/node/.config/gh || true
