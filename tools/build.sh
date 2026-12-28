#!/usr/bin/env bash
set -eu -o pipefail
cd "$(dirname "$0")/.."
: "${ANDROID_HOME:?Set ANDROID_HOME to the Android SDK}"
B="$ANDROID_HOME/build-tools/35.0.0"
PLATFORM="$ANDROID_HOME/platforms/android-35/android.jar"
SRC=app/src/main
variant=${1:-main}
assets="$SRC/assets"
manifest="$SRC/AndroidManifest.xml"
output=build/LastSeen.apk
test -s "$SRC/assets/film/credits.js" || { echo "Run python3 tools/footage.py first"; exit 1; }
test -s "$SRC/assets/index.html"
mkdir -p build
TMP=$(mktemp -d "$PWD/build/tmp.XXXXXX")
trap 'rm -rf "$TMP"' EXIT
case "$variant" in
    main) ;;
    hd|4k)
        python3 tools/stage.py "$TMP" "$variant"
        assets="$TMP/assets"
        manifest="$TMP/AndroidManifest.xml"
        output="build/LastSeen-${variant^^}.apk"
        ;;
    *) echo 'Usage: bash tools/build.sh [main|hd|4k]' >&2; exit 2 ;;
esac
mkdir "$TMP/classes" "$TMP/dex"
"$B/aapt2" compile --dir "$SRC/res" -o "$TMP/res.zip"
"$B/aapt2" link -o "$TMP/base.apk" -I "$PLATFORM" --manifest "$manifest" \
    --min-sdk-version 26 --target-sdk-version 35 -A "$assets" -0 mp4 -0 webp -0 woff2 "$TMP/res.zip"
if command -v javac > /dev/null; then
    javac -source 8 -target 8 -bootclasspath "$PLATFORM:$B/core-lambda-stubs.jar" -encoding UTF-8 -d "$TMP/classes" $(find "$SRC/java" -name '*.java')
else
    : "${ECJ_JAR:?Provide a JDK or path to ecj}"
    java -jar "$ECJ_JAR" -1.8 -proc:none -bootclasspath "$PLATFORM:$B/core-lambda-stubs.jar" -encoding UTF-8 -d "$TMP/classes" "$SRC/java"
fi
"$B/d8" --min-api 26 --lib "$PLATFORM" --output "$TMP/dex" $(find "$TMP/classes" -name '*.class')
zip -qj "$TMP/base.apk" "$TMP/dex/classes.dex"
"$B/zipalign" -f -p 4 "$TMP/base.apk" "$TMP/aligned.apk"
KEYSTORE="${LASTSEEN_KEYSTORE:-$HOME/.android/lastseen-test.p12}"
if [[ -z "${LASTSEEN_KEYSTORE:-}" ]]; then
    export LASTSEEN_KEYPASS=android
    if [[ ! -e "$KEYSTORE" ]]; then
        mkdir -p "$(dirname "$KEYSTORE")"
        ( umask 077; keytool -genkeypair -storetype PKCS12 -keyalg RSA -keysize 3072 -validity 10000 \
          -alias lastseen -keystore "$KEYSTORE" -storepass:env LASTSEEN_KEYPASS -dname "CN=Last Seen Test Build" )
    fi
fi
"$B/apksigner" sign --ks "$KEYSTORE" --ks-pass env:LASTSEEN_KEYPASS --out "$TMP/signed.apk" "$TMP/aligned.apk"
"$B/zipalign" -c -p 4 "$TMP/signed.apk"
"$B/apksigner" verify --verbose --print-certs "$TMP/signed.apk"
mv "$TMP/signed.apk" "$output"
sha256sum "$output"
