#!/bin/zsh
set -eu

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
LAUNCHER="$ROOT_DIR/Start Mindful Health Balance.command"
SHARED_LAUNCHER="$ROOT_DIR/tools/mhb_local_launcher.sh"

zsh -n "$LAUNCHER"
zsh -n "$SHARED_LAUNCHER"
grep -Fq 'exec "$SCRIPT_DIR/tools/mhb_local_launcher.sh" "$SCRIPT_DIR"' "$LAUNCHER"
grep -Fq 'HOST="127.0.0.1"' "$SHARED_LAUNCHER"
grep -Fq 'PORT="4173"' "$SHARED_LAUNCHER"
grep -Fq 'nohup "$PYTHON_BIN" -m http.server "$PORT" --bind "$HOST"' "$SHARED_LAUNCHER"
grep -Fq 'MHB_LAUNCHER_SKIP_OPEN' "$SHARED_LAUNCHER"
if grep -Eq '11434|/api/tags|Ollama' "$SHARED_LAUNCHER"; then
  print "Manual MHB startup must not probe a Vision runtime." >&2
  exit 1
fi
grep -Fq 'will not switch to another port automatically' "$SHARED_LAUNCHER"
if grep -Fq '0.0.0.0' "$LAUNCHER" "$SHARED_LAUNCHER"; then
  print "Launcher must not bind to 0.0.0.0" >&2
  exit 1
fi
if grep -Eq '417[4-6]' "$SHARED_LAUNCHER"; then
  print "Normal launcher must not contain noncanonical fallback ports." >&2
  exit 1
fi

print "Local launcher static tests passed."
