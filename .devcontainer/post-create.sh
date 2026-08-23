#!/usr/bin/env bash
set -euo pipefail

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

sudo npm install -g lefthook@latest
cargo install vtracer

WORKSPACE_DIR="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
TMUX_CONF_SOURCE="${WORKSPACE_DIR}/.devcontainer/tmux.conf"
TMUX_CONF_TARGET="${HOME}/.tmux.conf"

if [ -f "$TMUX_CONF_SOURCE" ]; then
  ln -sfn "$TMUX_CONF_SOURCE" "$TMUX_CONF_TARGET"
fi
