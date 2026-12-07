#!/bin/sh
# Rebuild the static site from the Lokota page source (../../lokota-pilot).
set -e
cd "$(dirname "$0")"
LK=../../lokota-pilot
NODE_PATH="$LK/node_modules" "$LK/node_modules/.bin/esbuild" entry.tsx --bundle --platform=node \
  --format=esm --jsx=automatic --alias:next/link=./link-stub.tsx --outfile=.render.mjs --log-level=warning \
  --banner:js="import{createRequire}from'module';const require=createRequire(import.meta.url);"
cd ..
node build/.render.mjs . site.css
rm build/.render.mjs
