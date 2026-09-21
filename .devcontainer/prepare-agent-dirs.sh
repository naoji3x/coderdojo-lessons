#!/usr/bin/env bash
# 永続化ボリューム上の AI CLI 用ディレクトリを作成・権限調整するスクリプト。
# postCreateCommand（初回のみ）と postStartCommand（起動のたび）の両方から呼ばれる。
# 初回作成時は postCreateCommand がこのあと Codex 等をインストールするため、
# その前に書き込み権限を整えておく必要がある。
set -euo pipefail

DIRS=(
  /home/node/.claude
  /home/node/.codex
  /home/node/.copilot
  /home/node/.config/git
  /home/node/.config/gh
  /home/node/.config/antigravity
)

sudo mkdir -p /home/node/.config
chmod 755 /home/node/.config

for d in "${DIRS[@]}"; do
  sudo mkdir -p "$d"
  sudo chown -R node:node "$d"
  chmod 700 "$d"
done
