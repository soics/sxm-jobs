#!/usr/bin/env bash
# Visit every reference site on a laptop with a real GPU, desktop pass then phone pass.
# Each visit writes screenshots, network.json, probe.json (resource sizes, three.js version, canvases, fonts),
# console.txt (including fps samples) and the site's JS/CSS bundles, then runs bundle_scan.py on them.
#
# Setup once:   python3 -m venv .venv && .venv/bin/pip install playwright && .venv/bin/playwright install chromium
# Run:          HEADED=1 ./run_visits.sh            (watch it; best for judging feel)
#               ONLY=zero ./run_visits.sh            (one site)
# Output:       ./visits/<name>/ and ./visits/summary.log
set -u
here="$(cd "$(dirname "$0")" && pwd)"
py="${PYTHON:-$here/.venv/bin/python}"
[ -x "$py" ] || py=python3
out="${OUT:-$PWD/visits}"
mkdir -p "$out"
log="$out/summary.log"

run() { # name url plan
  if [ -n "${ONLY:-}" ] && [ "$ONLY" != "$1" ]; then return; fi
  for mode in desk mob; do
    echo "=== $1 ($mode) $(date +%T)" >> "$log"
    if [ "$mode" = mob ]; then m=1; else m=0; fi
    MOBILE=$m timeout 240 "$py" -I "$here/visit.py" "$1-$mode" "$2" "$out" "$3" >> "$log" 2>&1 \
      || echo "  (stopped or failed: $?)" >> "$log"
    "$py" -I "$here/bundle_scan.py" "$out/$1-$mode" > "$out/$1-$mode/bundle-scan.json" 2>> "$log"
  done
}

# Plans: wait:<s> shot fps:<s> move scroll:<n> hscroll:<n> enter space click:<x>:<y> hold:<x>:<y>:<s>
#        circle:<x>:<y>:<r> keys:<key>:<s> drag:<x1>:<y1>:<x2>:<y2> sel:<css> probe   (x, y, r are 0..1 of the viewport)
run giulio     https://www.theycallmegiulio.com/        "wait:16,shot,probe,enter,wait:4,shot,fps:5,move,scroll:4,shot,scroll:6,shot,probe"
run zero       https://why.zero.university/             "wait:16,shot,probe,circle:0.5:0.5:0.25,wait:4,shot,hold:0.5:0.5:3,wait:3,shot,fps:5,scroll:6,shot,probe"
run ten        https://ten.375.studio/en/year           "wait:16,shot,probe,hscroll:6,shot,fps:5,drag:0.7:0.5:0.3:0.5,shot,hscroll:6,shot,probe"
run joseph     https://joseph-san.com/                  "wait:16,shot,probe,move,scroll:5,shot,fps:5,scroll:8,shot,probe"
run henry      https://henryheffernan.com/              "wait:16,shot,probe,click:0.5:0.5,wait:4,shot,fps:5,click:0.5:0.45,wait:3,shot,probe"
run sixg       https://6g-studio.com/                   "wait:16,shot,probe,move,scroll:5,shot,fps:5,scroll:8,shot,goto:https://6g-studio.com/404-test,wait:8,shot,probe"
run itom       https://itomdev.com/                     "wait:16,shot,probe,enter,wait:4,shot,scroll:6,shot,fps:5,scroll:6,shot,probe"
run messenger  https://messenger.abeto.co/              "wait:20,shot,probe,click:0.5:0.6,wait:6,shot,keys:KeyW:3,shot,fps:5,probe"
run bruno      https://bruno-simon.com/                 "wait:20,shot,probe,enter,wait:4,keys:ArrowUp:3,shot,keys:ArrowLeft:1,keys:ArrowUp:3,shot,fps:5,probe"
run sleepers   https://projects.thibautfoussard.com/the-sleepers/ "wait:16,shot,probe,move,scroll:4,shot,fps:5,probe"
run daiki      https://daikifujita.com/                 "wait:16,shot,probe,move,scroll:4,shot,fps:5,probe"
run goodgrowth https://goodgrowth.com/                  "wait:16,shot,probe,enter,wait:5,shot,move,scroll:4,shot,fps:5,probe"
run aurel      https://aurelienvigne.com/               "wait:16,shot,probe,enter,wait:4,keys:Space:1,shot,fps:5,probe"
run juan       https://juanmoraromero.com/              "wait:16,shot,probe,drag:0.7:0.5:0.2:0.4,shot,fps:5,probe"
run funtech    https://experience2026.funtech.inc/      "wait:20,shot,probe,enter,wait:4,shot,fps:5,probe"
run fly        https://fly.pieter.com/                  "wait:16,shot,probe,keys:KeyW:3,shot,fps:5,probe"
run prasetyo   https://prasetyoam.vercel.app/           "wait:16,shot,probe,move,click:0.5:0.5,wait:3,shot,fps:5,probe"
run bricelab   https://bricelab.dev/                    "wait:16,shot,probe,move,scroll:4,shot,fps:5,probe"
# Not yet listed because their exact URLs weren't confirmed from the cloud session (no access).
# Confirm the address in a browser, then uncomment. Atmos is the closest reference for SXM Jobs.
# run atmos    https://<confirm Atmos by Leeroy URL>/    "wait:16,shot,probe,scroll:6,shot,fps:5,scroll:8,shot,probe"
# run igloo    https://<confirm Igloo Inc URL>/          "wait:20,shot,probe,scroll:6,shot,fps:5,probe"
# run ponpon   https://<confirm Ponpon Mania URL>/       "wait:16,shot,probe,scroll:6,shot,fps:5,probe"
echo "=== ALL DONE $(date +%T)" >> "$log"
