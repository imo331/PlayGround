#!/usr/bin/env bash
set -euo pipefail

timed() {
  local label="$1"
  shift
  local started finished rc
  started="$(date +%s%3N)"
  rc=0
  "$@" || rc=$?
  finished="$(date +%s%3N)"
  printf '[timing] %s: %d ms (exit %d)\n' "$label" "$((finished - started))" "$rc" >&2
  return "$rc"
}

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
PROJECT_DIR="${PROJECT_DIR:-$SCRIPT_DIR}"
export PROJECT_DIR

if [[ -z "${CAPTURE_URL:-}" ]]; then
  echo "CAPTURE_URL must be set to the exact URL to capture." >&2
  exit 1
fi
if [[ -z "${CAPTURE_DIR:-}" ]]; then
  echo "CAPTURE_DIR must be set to an output directory outside the project." >&2
  exit 1
fi

timed "prepare capture directory" mkdir -p "$CAPTURE_DIR"

status=0
timed "run browser capture" node "$PROJECT_DIR/scripts/capture.mjs" || status=$?
exit "$status"
