#!/usr/bin/env bash
# Capture desktop and mobile screenshots of the running app.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
: "${CAPTURE_URL:?CAPTURE_URL must be set}"
: "${CAPTURE_DIR:?CAPTURE_DIR must be set}"

PROJECT_DIR_ABS="$(/usr/bin/time -p realpath -m -- "$PROJECT_DIR")"
CAPTURE_DIR_ABS="$(/usr/bin/time -p realpath -m -- "$CAPTURE_DIR")"
case "$CAPTURE_DIR_ABS/" in
  "$PROJECT_DIR_ABS/"*)
    echo "CAPTURE_DIR must be outside the project directory: $CAPTURE_DIR_ABS" >&2
    exit 1
    ;;
esac

/usr/bin/time -p mkdir -p "$CAPTURE_DIR_ABS"
cd "$PROJECT_DIR"

export CAPTURE_URL CAPTURE_DIR="$CAPTURE_DIR_ABS"
exec /usr/bin/time -p node "$PROJECT_DIR_ABS/scripts/capture.mjs"
