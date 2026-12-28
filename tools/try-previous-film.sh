#!/usr/bin/env bash
# Reuse only the videos and posters from the verified 3.0 CI build while available.
# If the shot list changes or the artifact expires, the normal encoder takes over.
set -euo pipefail
cd "$(dirname "$0")/.."
echo 'bdfe97e97ab6db3a5b147b991e3b80bfca2e44911a176869bf044f1cb49dc742  footage.json' | sha256sum --check --status
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
gh api "repos/$GITHUB_REPOSITORY/actions/artifacts/18019221024/zip" > "$dir/video.zip"
echo "bc2255bf5cb95d9528c2d62aa76d0ad1780ba7c656a0cdd4235e9d5da297b95a  $dir/video.zip" | sha256sum --check
unzip -p "$dir/video.zip" LastSeen.apk > "$dir/old.apk"
unzip -q "$dir/old.apk" 'assets/film/*' -d "$dir"
test "$(find "$dir/assets/film" -name '*.mp4' | wc -l)" -eq 74
test -s "$dir/assets/film/credits.js"
mkdir -p app/src/main/assets/film
cp -a "$dir/assets/film/." app/src/main/assets/film
