# Last Seen · The India Files

An offline Android mystery game. Start at a beach in Kerala, ask a witness about a missing photographer, find a landmark in a moving image and decide where the search team should look. Every file can be played independently.

## What's included

- 100 original short investigations in ten Indian settings, written in English. A short Tamil explanation is available under **How to play**.
- 20 short live-action stock shots, combined into 100 pairs. Ten location surveys let you tap a landmark. Ten archive clips carry the timed records puzzle. The events, field reports and characters are fictional. The footage is illustrative and does not depict the alleged events. There are no acted dialogue scenes.
- Offline 3840 × 2160 H.264 video, 1280 × 720 alternatives, still frames and a manual timeline. Auto fallback helps on devices with limited decoders. Settings include a 720p preference, sound effects, larger text and reduced motion.
- Messages, notes, four kinds of record verification, a decision screen and an explanation for each case. Retry unsupported theories without losing clues.
- No server, advertising, accounts, purchases or Android permission requests. Progress is local to this install. Clearing app data or uninstalling removes it.

## Getting the Android test build

Open [Actions](../../actions/workflows/android.yml), choose a successful **Last Seen Android** run, and download the **LastSeen-Android** artifact. Extract the ZIP to get the APK. The workflow runs on changes to the game, tests or build scripts on main. It can also be run manually.

Android 8 or later with an up-to-date Android System WebView is recommended. This is a test build. Each new hosted runner generates a fresh test signing key. APKs with different signatures cannot update each other. Keep a stable signing key outside Git for any release intended to receive updates.

## Building locally

On Linux, use JDK 21, Android SDK Platform 35 and Build Tools 35.0.0, Node 18+, curl, zip, Python 3.10+ and FFmpeg with libx264 and WebP support. Set ANDROID_HOME to the SDK directory. Run from the project root.

```sh
node tests/cases.cjs
python3 tools/footage.py
bash tools/build.sh
```

The media step requires internet access during the first build. It fetches the specific sources in [footage.json](footage.json), verifies their hashes and dimensions and builds muted clips and fallback images. The generated assets and cache are excluded from Git. Remove the generated film directory and rerun the media step to re-encode. The installed game needs no network.

The APK is written to `build/LastSeen.apk`. The build script checks alignment and the signing certificate. Local builds reuse a test keystore in the user's Android configuration folder. To supply a private single-key release keystore, provide LASTSEEN_KEYSTORE and LASTSEEN_KEYPASS as private environment variables and never commit their values.

## Project layout

- [Android host](app/src/main/java/app/lastseen/india/GameActivity.java) serves the packaged files under an isolated local origin, including byte-range reads for seeking.
- [Story files](app/src/main/assets/cases) contain ten stories per location. The engine alternates locations as the investigation number increases.
- [World data](app/src/main/assets/world.js) holds landmark tracking, evidence references and record puzzle rules.
- [Game interface](app/src/main/assets/game.js) renders phone interactions, evidence and local progress.
- [Content checks](tests/cases.cjs) verify record references, answer choices, clue uniqueness and all film pairings.

## Credits

The opening illustration is AI-generated for this game. All video sources are credited by creator, original page and Pexels ID in [the shot list](footage.json) and in Settings. Clips are used as elements of this interactive work under the [Pexels license](https://www.pexels.com/license/). Do not redistribute them as standalone stock footage. Real people, brands and locations in these clips have no association with the fictional events. No game assets or footage from other games are included.

Bebas Neue and DM Sans are packaged under the SIL Open Font License. The license texts accompany the fonts in [assets/fonts](app/src/main/assets/fonts).

### Optional playback checks

After preparing the media, install Python Playwright and use an H.264-capable Chromium browser. Set BROWSER_PATH to its executable if using a custom installation. Run `python3 tests/play.py`. It goes through every case, selects a wrong frame and a wrong answer before retrying, checks saved progress, exercises notes and search, and verifies enlarged-video hit detection at four sizes.
