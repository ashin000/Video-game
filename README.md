# Last Seen · The India Files

An offline Android investigation game set across India. Choose **Cold cases** on the home screen for the three longer stories or **Video cases** for the original 100 short investigations.

## Install options in 3.1

**Last Seen HD** packages all cases and all 37 clips in 720p. It uses a separate app ID, `app.lastseen.casefiles`, so an existing install of Last Seen Video can stay on the device. The two apps have independent saves. There is no automatic transfer between them. Keep the older install to retain its progress.

**Last Seen 4K** uses the HD app ID and includes both 720p and 4K. The two copies can update each other with the same signing key. To retain progress use updates from the same distributor. Android will reject a differently signed update even when the title is the same.

## Cold cases 3.0

- **The Man in 8C** · Kochi. A confession surfaces 28 years after a passenger disappears from a flight. Examine the paper, compare currency serials, question the reporter and reconstruct what a witness actually said. Decide which claims the evidence supports.
- **The Light That Came Back** · Kanyakumari. A distress call reopens an old disappearance. Read a light pattern, synchronise the harbour clock, tune the radio and follow a drifting buoy to pick a search square.
- **Platform Zero** · Mumbai. A porter’s cassette and a damaged reel offer two versions of his last shift. Restore the sequence, catch a cut and compare torn parcel receipts to find the original film.
- Each story has four leads. Pick which lead to follow first. New evidence opens more lines of inquiry. File an early theory or gather more proof. The game saves notes, findings and outcomes on the device. Reopen the evidence to try another ending.
- The first story draws inspiration from the D. B. Cooper mystery. All people, airlines, testimony, records and conclusions in the game are fictional. The scenes combine real stock video, three original ambient sound effects, captions and interactive reconstructions. The interviews are written dialogue.
- The original full package remains `app.lastseen.reels`. Version 3 preserves version 2 progress when installed over a copy signed with the same key.

## Short video cases and Classic mode

- 100 original fictional mysteries with 239 playable scenes. Each case has a different sequence of methods, from one short observation to five linked tasks. The game starts directly in the footage after selecting a file.
- 15 methods. Capture an event, tap evidence, reconstruct the order of frames, swap moving tiles, track a subject, synchronise a still, find a crop, switch cameras, reconstruct a route, correct a reflection, catch a splice, swipe with motion, trim an interval, recover a missing frame or count objects.
- 32 short stock videos illustrate these 100 cases. Five more clips bring the shared library to 37 films in version 3. The dispatches, instructions and outcomes are written in English. A short Tamil introduction is available under How to play. The clips illustrate fictional events. There are no filmed dialogue scenes.
- 3840 × 2160 H.264 with a 1280 × 720 alternative for each clip. Enlarged playback, scrubbing, half speed, hints and auto-save after each solved scene. The camera insert, frame references and puzzle canvas use smaller versions. The films are silent, with optional interface sounds.
- Open Settings → Play the original cases for the previous 100 interview and code mysteries. Classic and video saves stay separate. Version 2 installs as `app.lastseen.reels` alongside the original `app.lastseen.india`. It does not import saves from another app.
- No server, advertising, accounts, purchases or Android permission requests. Clearing app data or uninstalling removes that install’s progress.

## Getting the Android test build

Open [Actions](../../actions/workflows/android.yml), choose a successful **Last Seen Android** run, and download the **LastSeen-Android** artifact. Extract the ZIP to get the APK. The separate **LastSeen-HD** artifact contains the smaller edition. The workflow runs on changes to the game, tests or build scripts on main. It can also be run manually.

Android 8 or later with an up-to-date Android System WebView is recommended. This is a test build. Each new hosted runner generates a fresh test signing key. APKs with different signatures cannot update each other. Keep a stable signing key outside Git for any release intended to receive updates.

## Building locally

On Linux, use JDK 21, Android SDK Platform 35 and Build Tools 35.0.0, Node 18+, curl, zip, Python 3.10+ and FFmpeg with libx264 and WebP support. Set ANDROID_HOME to the SDK directory. Run from the project root.

```sh
node tests/cases.cjs
python3 tools/footage.py
bash tools/build.sh
```

Run `bash tools/build.sh hd` or `bash tools/build.sh 4k` for the alternate install, written to `build/LastSeen-HD.apk` or `build/LastSeen-4K.apk`. Both use the same local key. On an isolated test emulator, build all three editions and run `ANDROID_SERIAL=emulator-5554 bash tests/install.sh` to verify coexistence, updating and launch. CI uses an Android 15 emulator and a temporary test key. It reuses verified film assets from the 3.0 build while available and runs the encoder if the source list changes or that artifact expires.

The media step requires internet access during the first build. It fetches the specific sources in [footage.json](footage.json), verifies their hashes and dimensions and builds muted clips, poster images and nine reference frames per film. The generated assets and cache are excluded from Git. Remove the generated film directory and rerun the media step to re-encode. The installed game needs no network.

The APK is written to `build/LastSeen.apk`. The build script checks alignment and the signing certificate. Local builds reuse a test keystore in the user's Android configuration folder. To supply a private single-key release keystore, provide LASTSEEN_KEYSTORE and LASTSEEN_KEYPASS as private environment variables and never commit their values.

## Project layout

- [Android host](app/src/main/java/app/lastseen/india/GameActivity.java) serves the packaged files under an isolated local origin, including byte-range reads for seeking.
- [Cold-case scripts](app/src/main/assets/cold/cases.js) and [interactive evidence](app/src/main/assets/cold/game.js) drive the three longer stories.
- [Video cases](app/src/main/assets/missions.js) contain the authored clues, source film numbers, target coordinates and endings.
- [Video methods](app/src/main/assets/reels.js) define each task type. [Playback and input](app/src/main/assets/director.js) implement the interactive scenes.
- [Classic files](app/src/main/assets/cases) and the [classic interface](app/src/main/assets/game.js) remain available from Settings.
- [Content checks](tests/cases.cjs) reject repeated paths, adjacent cases with the same first method, duplicate prompts, impossible frame gaps and missing footage references.

## Credits

The opening illustration is AI-generated for this game. All video sources are listed by Pexels ID with source links and available creator names in [the shot list](footage.json) and in Settings. Clips are used as elements of this interactive work under the [Pexels license](https://www.pexels.com/license/). Do not redistribute them as standalone stock footage. Real people, brands and locations in these clips have no association with the fictional events. No game assets or footage from other games are included.

Bebas Neue and DM Sans are packaged under the SIL Open Font License. The license texts accompany the fonts in [assets/fonts](app/src/main/assets/fonts).

### Optional playback checks

After preparing the media, install Python Playwright and an H.264-capable Chromium. Set BROWSER_PATH to the browser executable if using a custom installation.

```sh
python3 tests/video.py
python3 tests/play.py
python3 tests/cold.py
```

The video test uses the game controls and expected targets from the case data to visit all 239 scenes, exercise retries, resume after a reload and return from Classic mode. This verifies that each case can be completed with the authored answers. Reviewing whether clues are intuitive still requires human playtesting. The second test covers the original 100 cases.

The cold-case test covers all 12 leads and 11 decisions, including early reports, incomplete evidence, retries, saved notes and reloading the game.
