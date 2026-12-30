#!/usr/bin/env bash
# Build the static app into ./dist and serve it in the foreground.
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-3000}"
OPENCODE_WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
DIST_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_FILE="$OPENCODE_WEB_DIR/deployment-output.json"

cd "$PROJECT_DIR"

# Install dependencies only when the project actually declares some.
if [[ -f package-lock.json ]]; then
  /usr/bin/time -p npm ci --no-audit --no-fund
elif /usr/bin/time -p node -e 'const p=require("./package.json"); process.exit(Object.keys({...p.dependencies,...p.devDependencies}).length ? 0 : 1)'; then
  /usr/bin/time -p npm install --no-audit --no-fund
else
  echo 'No package dependencies to install.'
fi

# Build the static deployment directory inside the project.
/usr/bin/time -p rm -rf "$DIST_DIR"
/usr/bin/time -p mkdir -p "$DIST_DIR"
/usr/bin/time -p cp -R "$PROJECT_DIR/index.html" "$PROJECT_DIR/css" "$PROJECT_DIR/js" "$PROJECT_DIR/vendor" "$DIST_DIR/"
/usr/bin/time -p test -f "$DIST_DIR/index.html"

# Publish deployment metadata for the controller.
/usr/bin/time -p mkdir -p "$OPENCODE_WEB_DIR"
/usr/bin/time -p node -e 'const fs=require("node:fs"); const [file, project, directory]=process.argv.slice(1); fs.writeFileSync(file, JSON.stringify({project, directory})+"\n");' "$DEPLOYMENT_FILE" "$PROJECT_DIR" "$DIST_DIR"
/usr/bin/time -p ls -la "$DEPLOYMENT_FILE"

echo "Serving $DIST_DIR on port $PORT"
exec /usr/bin/time -p node "$PROJECT_DIR/scripts/serve-static.mjs" "$DIST_DIR" "$PORT"
