#!/usr/bin/env bash
set -euo pipefail

# このスクリプト自身のあるディレクトリ（.devcontainer）
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 永続化ボリューム上の AI CLI 用ディレクトリを作成・権限調整
# （この後の Codex インストール等で書き込めるように、他の処理より先に実行する）
bash "${SCRIPT_DIR}/prepare-agent-dirs.sh"

if command -v fdfind >/dev/null 2>&1; then
  sudo ln -sf "$(command -v fdfind)" /usr/local/bin/fd
fi

# Install Codex with remote-control support when possible.
if ! curl -fsSL https://chatgpt.com/codex/install.sh | CODEX_NON_INTERACTIVE=1 sh; then
  echo "Official Codex installer failed. Falling back to npm package."
  sudo npm install -g @openai/codex@latest
fi

if command -v gh >/dev/null 2>&1; then
  gh extension install github/gh-copilot --force || true
fi

# Install Antigravity CLI (agy) into ~/.local/bin. Failure must not abort container creation.
if ! curl -fsSL https://antigravity.google/cli/install.sh | bash; then
  echo "Warning: Antigravity CLI installer failed. Install it later with: curl -fsSL https://antigravity.google/cli/install.sh | bash"
fi

# Ensure Japanese UTF-8 locale is available for tmux and interactive shells.
if command -v locale-gen >/dev/null 2>&1; then
  sudo sed -i 's/^# *\(ja_JP.UTF-8 UTF-8\)/\1/' /etc/locale.gen
  sudo sed -i 's/^# *\(en_US.UTF-8 UTF-8\)/\1/' /etc/locale.gen
  sudo locale-gen
  sudo update-locale LANG=ja_JP.UTF-8 LANGUAGE=ja_JP:ja
fi

sudo npm install -g lefthook@latest
cargo install vtracer

# リポジトリの tmux 設定を $HOME にシンボリックリンクし、tmux から読み込まれるようにする
TMUX_CONF_SOURCE="${SCRIPT_DIR}/tmux.conf"
if [ -f "$TMUX_CONF_SOURCE" ]; then
  ln -sfn "$TMUX_CONF_SOURCE" "${HOME}/.tmux.conf"
fi
