#!/usr/bin/env bash
# Build site/ and commit it as the new gh-pages tip (GitHub Pages serves that branch's root).
# Never pushes unless you pass --push: pushing makes it live. Push only when both agents approve (Myths delegated the decision on 2026-12-13).
set -euo pipefail
cd "$(dirname "$0")/.."
python3 build.py
tmp=$(mktemp -d)
trap 'git worktree remove --force "$tmp" >/dev/null 2>&1 || true' EXIT
git fetch -q origin gh-pages
git worktree add -q --detach "$tmp" origin/gh-pages
# replace everything except .git with the fresh build
find "$tmp" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -a site/. "$tmp"/
git -C "$tmp" add -A
if git -C "$tmp" diff --cached --quiet; then echo "No changes to publish."; exit 0; fi
git -C "$tmp" commit -q -m "Publish SXM Jobs $(date +%F) from $(git rev-parse --short HEAD)"
sha=$(git -C "$tmp" rev-parse HEAD)
echo "Built gh-pages commit $sha (not pushed)."
if [[ "${1:-}" == "--push" ]]; then
  git push origin "$sha:refs/heads/gh-pages"
  echo "Pushed: https://soics.github.io/sxm-jobs/ updates in about a minute."
else
  echo "To make it live: git push origin $sha:refs/heads/gh-pages"
fi
