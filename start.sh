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
timed "change to project directory" cd "$PROJECT_DIR"
PROJECT_DIR="$(pwd -P)"
PORT="${PORT:-3000}"
export PORT
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
LOCKFILE="$PROJECT_DIR/package-lock.json"
STAMP="$PROJECT_DIR/node_modules/.cache/omgithub-deps.sha256"

case "$DIST_DIR/" in
  "$PROJECT_DIR/"*) ;;
  *)
    echo "Refusing to use a build directory outside PROJECT_DIR: $DIST_DIR" >&2
    exit 1
    ;;
esac

timed "prepare metadata directory" mkdir -p "$WEB_DIR"

deps_hash="$(cat "$PROJECT_DIR/package.json" "$LOCKFILE" 2>/dev/null | sha256sum | cut -d' ' -f1)"
installed_hash=""
if [[ -f "$STAMP" ]]; then installed_hash="$(cat "$STAMP")"; fi

if [[ ! -f "$PROJECT_DIR/node_modules/vite/bin/vite.js" || "$installed_hash" != "$deps_hash" ]]; then
  echo "[start] Installing project dependencies" >&2
  if [[ -f "$LOCKFILE" ]]; then
    timed "npm ci" npm ci --no-audit --no-fund --prefer-offline
  else
    timed "npm install" npm install --no-audit --no-fund --prefer-offline
  fi
  timed "record dependency stamp" mkdir -p "$(dirname "$STAMP")"
  printf '%s\n' "$deps_hash" > "$STAMP"
else
  echo "[start] Dependencies are up to date" >&2
fi

echo "[start] Building production bundle into $DIST_DIR" >&2
timed "vite build" node "$PROJECT_DIR/node_modules/vite/bin/vite.js" build --base ./

if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "Build did not produce $DIST_DIR/index.html" >&2
  exit 1
fi

timed "write deployment-output.json" node --input-type=module -e '
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
const [project, directory, output] = process.argv.slice(1);
const metadata = { project: resolve(project), directory: resolve(directory) };
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, JSON.stringify(metadata));
' "$PROJECT_DIR" "$DIST_DIR" "$WEB_DIR/deployment-output.json"

printf '[timing] serve: starting foreground server on 0.0.0.0:%s\n' "$PORT" >&2
exec /usr/bin/time -p node "$PROJECT_DIR/scripts/serve-dist.mjs" "$DIST_DIR"
