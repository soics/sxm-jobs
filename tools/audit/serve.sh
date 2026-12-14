#!/bin/sh
# Serve site/ at http://127.0.0.1:${1:-8770}/sxm-jobs/, the same path GitHub Pages uses.
root=$(mktemp -d)
ln -s "$(cd "$(dirname "$0")/../.." && pwd)/site" "$root/sxm-jobs"
exec python3 -m http.server "${1:-8770}" --bind 127.0.0.1 --directory "$root"
