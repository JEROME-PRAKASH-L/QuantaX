#!/bin/zsh
set -e
cd "$(dirname "$0")"
export PATH="$PWD/.tools/bin:$PATH"
if [[ ! -x node_modules/.bin/next ]]; then npm ci; fi
if curl --silent --fail http://127.0.0.1:3000/ | grep -q '<title>QuntaX'; then
  open http://127.0.0.1:3000
  exit
fi
(
  for attempt in {1..45}; do
    if curl --silent --fail http://127.0.0.1:3000/ | grep -q '<title>QuntaX'; then
      open http://127.0.0.1:3000
      break
    fi
    sleep 1
  done
) &
npm run dev -- -H 127.0.0.1 -p 3000
