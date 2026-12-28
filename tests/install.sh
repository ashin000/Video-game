#!/usr/bin/env bash
# Run on an isolated Android test device. Keep any other installs and data in place.
set -euo pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_SERIAL:?Select an Android emulator with ANDROID_SERIAL}"
app=app.lastseen.casefiles
original=app.lastseen.reels
start_game() {
    local pkg=$1
    adb shell am force-stop "$pkg"
    adb shell am start -W -n "$pkg/app.lastseen.india.GameActivity" | tee build/launch.log
    grep -q 'Status: ok' build/launch.log
    sleep 5
    adb shell pidof "$pkg"
    adb shell dumpsys activity activities | grep -F "$pkg/app.lastseen.india.GameActivity" > build/resumed.log
    adb exec-out screencap -p > "build/$2.png"
}
adb install -r build/LastSeen.apk
start_game "$original" original
adb install -r build/LastSeen-HD.apk
adb shell pm path "$original"
adb shell pm path "$app"
start_game "$app" hd
adb install -r build/LastSeen-4K.apk
start_game "$app" full
adb shell pm path "$original"
echo 'PASS: original and HD installed together, HD updated to 4K, all three launched.'
